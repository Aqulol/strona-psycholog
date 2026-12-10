import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {requiredConnectOrigins, validateContactHosting} from '../lib/contact-endpoint.mjs';

const endpoint = 'https://gabinet-kontakt.synthetic.workers.dev/kontakt';
const origin = new URL(endpoint).origin;
const {hosting} = JSON.parse(readFileSync(new URL('../firebase.json',import.meta.url),'utf8'));
const withConnect = source => ({headers:[{source:'**', headers:[{key:'Content-Security-Policy', value:`default-src 'self'; connect-src ${source}; form-action 'self'`}]}]});
const requiredConnect = ["'self'", ...requiredConnectOrigins].join(' ');

test('pending configuration does not allow an unknown external origin',()=>{
  const pending = withConnect(requiredConnect);
  assert.doesNotThrow(()=>validateContactHosting(undefined,pending));
  assert.throws(()=>validateContactHosting(endpoint,pending),/connect-src/);
});
test('production hosting allows the deployed contact worker',()=>{
  assert.doesNotThrow(()=>validateContactHosting('https://gabinet-kontakt.gabinet-plebaniak.workers.dev/kontakt',hosting));
  assert.throws(()=>validateContactHosting(endpoint,hosting),/connect-src/);
});
test('configured production build requires exact endpoint and CSP origin',()=>{
  const exact=withConnect(`${requiredConnect} ${origin}`);
  assert.doesNotThrow(()=>validateContactHosting(endpoint,exact));
  for(const value of [endpoint+'/',endpoint+'?q=1',endpoint+'\n',endpoint.replace('https','http')]) assert.throws(()=>validateContactHosting(value,exact),/NEXT_PUBLIC_CONTACT_ENDPOINT/);
  for(const policy of [`${requiredConnect} ${origin}/kontakt`, `${requiredConnect} https://*.workers.dev`, `${requiredConnect} ${origin} *`, `${origin}`]) assert.throws(()=>validateContactHosting(endpoint,withConnect(policy)),/connect-src/);
});

test('conversion endpoint is dormant by default and must be on the exact allowlist when configured',()=>{
  const analytics='https://gabinet-statystyki.synthetic.workers.dev/zdarzenie';
  const analyticsOrigin=new URL(analytics).origin;
  assert.doesNotThrow(()=>validateContactHosting(endpoint,withConnect(`${requiredConnect} ${origin} ${analyticsOrigin}`),analytics));
  assert.throws(()=>validateContactHosting(endpoint,withConnect(`${requiredConnect} ${origin}`),analytics),/connect-src/);
  assert.throws(()=>validateContactHosting(undefined,withConnect(`${requiredConnect} ${analyticsOrigin}`)),/connect-src/);
  assert.throws(()=>validateContactHosting(undefined,hosting,analytics+'?x=1'),/CONVERSION_ENDPOINT/);
});
