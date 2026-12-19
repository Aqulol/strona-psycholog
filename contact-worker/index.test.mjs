import assert from 'node:assert/strict';
import {test} from 'node:test';
import worker from './index.mjs';

const URL = 'https://gabinet-kontakt.test.workers.dev/kontakt';
const origin = 'https://psychologplebaniak.pl';
const payload = {name:'Test techniczny',email:'test@example.test',phone:'',subject:'',message:'Test bez danych osobowych',website:''};
const allow = {limit:async()=>({success:true})};
const env = {SITE_ORIGIN:origin,RESEND_API_KEY:'intentionally-invalid-test-value', MAIL_FROM:'formularz@example.test',PER_IP:allow,SEND_BUDGET:allow};
const request = (body=JSON.stringify(payload), headers={}) => new Request(URL,{method:'POST',headers:{Origin:origin,'CF-Connecting-IP':'192.0.2.1','Content-Type':'application/json',...headers},body});

test('callback accepts only phone and availability and sends a distinct email without Reply-To', async (t) => {
  const callback = {kind:'callback',phone:'202 555 0147',time:'czwartek po 16:00',website:''};
  const mail = t.mock.method(globalThis,'fetch',async (_url, options) => {
    assert.deepEqual(JSON.parse(options.body),{
      from:env.MAIL_FROM,to:['gpplebaniak@gmail.com'],
      subject:'Prośba o bezpłatną rozmowę',
      text:'Numer do oddzwonienia: 202 555 0147\nDogodna pora: czwartek po 16:00',
    });
    return Response.json({id:'test-callback'});
  });
  for (const extra of [{phone:'123'},{time:' '},{time:'a\nb'},{website:'bot'},{email:'test@example.test'}]) {
    await rejected(request(JSON.stringify({...callback,...extra})),env,400);
  }
  const response = await worker.fetch(request(JSON.stringify(callback)),env);
  assert.equal(response.status,200);
  assert.deepEqual(await response.json(),{status:'accepted'});
  assert.equal(mail.mock.callCount(),1);
});

async function rejected(req, config, status) {
  const res = await worker.fetch(req,config);
  assert.equal(res.status,status);
  assert.equal(res.headers.get('Cache-Control'),'no-store');
  assert.equal((await res.json()).status,'error');
  return res;
}

test('CORS allows only POST preflight from the configured site', async()=>{
  const preflight = (site, method) => new Request(URL,{method:'OPTIONS',headers:{Origin:site,'Access-Control-Request-Method':method,'Access-Control-Request-Headers':'content-type'}});
  const res = await worker.fetch(preflight(origin,'POST'),env);
  assert.equal(res.status,204);
  assert.equal(res.headers.get('Access-Control-Allow-Origin'),origin);
  assert.equal(res.headers.get('Vary'),'Origin');
  const forbidden = await rejected(preflight('https://other.example','POST'),env,403);
  assert.equal(forbidden.headers.get('Access-Control-Allow-Origin'),null);
  await rejected(preflight(origin,'PUT'),env,405);
  await rejected(request(undefined,{'Content-Type':'text/plain'}),env,415);
});

test('server validates fields, phone and reply address and bounds streamed input', async()=>{
  const mustNotSend = {...env,SEND_BUDGET:{limit:async()=>assert.fail('invalid submission reached send budget')}};
  for (const patch of [{email:'bad'}, {email:'a,b@example.test'}, {website:'robot'}, {email:'test@example.test\r\n'}, {message:'x'.repeat(1001)}, {phone:'abc12345678'}, {subject:'Subject\nOther'}, {message:'short'}, {unexpected:true}]) {
    await rejected(request(JSON.stringify({...payload,...patch})),mustNotSend,400);
  }
  await rejected(request('x'.repeat(8193)),mustNotSend,413);
  await rejected(request('{'),mustNotSend,400);
});

test('missing secrets and both rate limits fail closed', async()=>{
  const deny = {limit:async()=>({success:false})};
  await rejected(request(),{...env,RESEND_API_KEY:undefined},503);
  for (const name of ['PER_IP','SEND_BUDGET']) {
    const res = await rejected(request(),{...env,[name]:deny},429);
    assert.equal(res.headers.get('Retry-After'),'60');
  }
});

test('mail API refusal, quota exhaustion and malformed receipts never report success', async(t)=>{
  for (const [status,expected] of [[302,503],[401,503],[429,429],[503,503],[200,503]]) {
    const mock = t.mock.method(globalThis,'fetch',async(url, options)=>{
      assert.equal(url,'https://api.resend.com/emails');
      const body = JSON.parse(options.body);
      assert.deepEqual(body.to,['gpplebaniak@gmail.com']);
      assert.equal(body.reply_to,payload.email);
      assert.ok(body.text.includes(payload.message));
      assert.ok(!options.body.includes('192.0.2.1'));
      return Response.json({unexpected:'no accepted message identifier'},{status});
    });
    await rejected(request(),env,expected);
    assert.equal(mock.mock.callCount(),1);
    mock.mock.restore();
  }
});

test('only a provider acceptance receipt yields success; outbound mail is fixed and text-only', async(t)=>{
  const unique = {...payload,subject:'Temat testowy',phone:'+48 500 000 000',message:'Syntetyczna wiadomość\nDrugi wiersz.'};
  const mock = t.mock.method(globalThis,'fetch',async(url, options)=>{
    assert.equal(url,'https://api.resend.com/emails');
    assert.equal(options.redirect,'manual');
    assert.deepEqual(JSON.parse(options.body),{
      from:env.MAIL_FROM,to:['gpplebaniak@gmail.com'],reply_to:unique.email,
      subject:'Wiadomość z formularza gabinetu',
      text:`Imię: ${unique.name}\nE-mail: ${unique.email}\nTelefon: ${unique.phone}\nTemat: ${unique.subject}\n\n${unique.message}`,
    });
    return Response.json({id:'synthetic-provider-receipt'},{status:200});
  });
  const res = await worker.fetch(request(JSON.stringify(unique)),env);
  assert.equal(mock.mock.callCount(),1);
  assert.equal(res.status,200);
  assert.equal(res.headers.get('Access-Control-Allow-Origin'),origin);
  assert.deepEqual(await res.json(),{status:'accepted'});
});

test('network failure and non-JSON provider response cannot confirm acceptance', async(t)=>{
  const mock = t.mock.method(globalThis,'fetch',async()=>{throw new Error('Fake network failure');});
  await rejected(request(),env,503);
  mock.mock.mockImplementation(async()=>new Response('not a receipt'));
  await rejected(request(),env,503);
});

test('failed delivery logs one line with codes and statuses only, never personal data', async(t)=>{
  const lines = [];
  for (const level of ['error','warn','log','info']) t.mock.method(console,level,(...args)=>lines.push(args.join(' ')));
  const mock = t.mock.method(globalThis,'fetch',async()=>Response.json({message:'provider says no'},{status:401}));
  await rejected(request(),env,503);
  assert.deepEqual(lines.map(line=>JSON.parse(line)),[{event:'send_failed',status:503,upstream:401}]);
  mock.mock.mockImplementation(async()=>{throw new Error(payload.email);});
  await rejected(request(),env,503);
  const all = lines.join('\n');
  for (const secret of [payload.name,payload.email,payload.message,'192.0.2.1',env.RESEND_API_KEY,'provider says no']) assert.ok(!all.includes(secret),secret);
  assert.equal(lines.length,2);
});
