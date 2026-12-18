import assert from 'node:assert/strict';
import {test} from 'node:test';
import worker from './index.mjs';
import {validBookingContact} from '../lib/booking-contact.mjs';

// Kontrakt: rezerwacja przyjęta przez klienta musi przejść przez Worker (inaczej terapeuta nie dostaje e-maila).
const origin = 'https://psychologplebaniak.pl';
const allow = {limit:async()=>({success:true})};
const env = {SITE_ORIGIN:origin,RESEND_API_KEY:'intentionally-invalid-test-value',MAIL_FROM:'formularz@example.test',PER_IP:allow,SEND_BUDGET:allow};

async function workerAccepts(t, contact) {
  t.mock.method(globalThis,'fetch',async () => Response.json({id:'contract'}));
  const body = JSON.stringify({...contact,subject:'Rezerwacja terminu z kalendarza',website:'',message:'Rezerwacja terminu: test kontraktu'});
  const res = await worker.fetch(new Request('https://gabinet-kontakt.test.workers.dev/kontakt',{method:'POST',
    headers:{Origin:origin,'CF-Connecting-IP':'192.0.2.1','Content-Type':'application/json'},body}),env);
  t.mock.restoreAll();
  return res.status === 200;
}

const ok = {name:'Jan Test',email:'jan@example.pl',phone:'600 600 600'};
const samples = [
  ['poprawne dane', ok, true],
  ['telefon +48 z nawiasami', {...ok,phone:'+48 (71) 600-60-60'}, true],
  ['telefon 6 cyfr', {...ok,phone:'600600'}, false],
  ['telefon 7 cyfr', {...ok,phone:'6006006'}, true],
  ['telefon 15 cyfr', {...ok,phone:'123456789012345'}, true],
  ['telefon 16 cyfr', {...ok,phone:'1234567890123456'}, false],
  ['telefon z literami', {...ok,phone:'600 abc 600'}, false],
  ['telefon dłuższy niż 24 znaki', {...ok,phone:'+48 600 600 600 600 600 6'}, false],
  ['e-mail z polską literą', {...ok,email:'łukasz@example.pl'}, false],
  ['e-mail bez domeny najwyższego poziomu', {...ok,email:'jan@example'}, false],
  ['e-mail z podwójną kropką', {...ok,email:'jan..test@example.pl'}, false],
  ['e-mail z plusem', {...ok,email:'jan+wizyta@example.pl'}, true],
  ['e-mail dłuższy niż 160 znaków', {...ok,email:`${'a'.repeat(150)}@example.pl`}, false],
  ['imię za krótkie', {...ok,name:'J'}, false],
  ['imię dłuższe niż 80 znaków', {...ok,name:'J'.repeat(81)}, false],
  ['imię ze znakiem sterującym', {...ok,name:'Jan\u0007'}, false],
];

for (const [label, contact, expected] of samples) {
  test(`klient i Worker zgodni: ${label}`, async (t) => {
    assert.equal(validBookingContact(contact), expected, 'klient');
    assert.equal(await workerAccepts(t, contact), expected, 'Worker');
  });
}
