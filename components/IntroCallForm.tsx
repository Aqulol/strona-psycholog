'use client';

import {useId, useRef, useState, type FormEvent} from 'react';
import {contactEndpoint} from '../lib/contact-endpoint.mjs';
import {measure} from '../lib/analytics';

const endpoint = contactEndpoint(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT);

export default function IntroCallForm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const title = useId();
  const inFlight = useRef(false);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{text:string; error?:boolean}>();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const phone = String(data.get('phone') ?? '').trim();
    const time = String(data.get('time') ?? '').trim();
    if (!/^\+?[0-9 ()-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g,'')) || !time) {
      setFeedback({error:true,text:'Proszę podać poprawny numer telefonu i dogodną porę.'});
      return;
    }
    if (!endpoint) return;
    inFlight.current = true;
    setSending(true);
    setFeedback(undefined);
    try {
      const response = await fetch(endpoint,{
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({kind:'callback',phone,time,website:data.get('website')}),
        signal:AbortSignal.timeout(18_000), credentials:'omit', referrerPolicy:'no-referrer',
        redirect:'error', cache:'no-store',
      });
      const result = await response.json().catch(() => null);
      if (response.status === 429) {
        setFeedback({error:true,text:'Limit wysyłki został osiągnięty. Proszę spróbować ponownie za kilka minut.'});
        return;
      }
      if (!response.ok || result?.status !== 'accepted') throw new Error('Delivery unconfirmed');
      measure('intro_call_submit');
      form.reset();
      setFeedback({text:'Prośba została przyjęta do wysyłki. Skontaktuję się, żeby potwierdzić termin.'});
    } catch {
      setFeedback({error:true,text:'Nie udało się potwierdzić wysłania prośby. Proszę sprawdzić połączenie i spróbować ponownie albo zadzwonić.'});
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  }

  if (!endpoint) return null;
  return <>
    <button ref={trigger} type="button" className="button-secondary intro-call-trigger" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>Poproś o oddzwonienie</button>
    <dialog ref={dialog} className="intro-call-dialog" aria-labelledby={title} aria-describedby={`${title}-description`} onClose={() => trigger.current?.focus()}>
      <header className="intro-call-dialog-header">
        <h2 id={title}>Bezpłatna rozmowa</h2>
        <p id={`${title}-description`}>Bez zobowiązań. 15 minut rozmowy wstępnej.</p>
        <button className="intro-call-close" type="button" aria-label="Zamknij okno" onClick={() => dialog.current?.close()}><span aria-hidden="true">×</span></button>
      </header>
      <form method="post" onSubmit={submit}>
        <label>Numer do oddzwonienia <input name="phone" type="tel" autoComplete="tel" required maxLength={24}/></label>
        <label>Dogodna pora <input name="time" type="text" required maxLength={80} placeholder="Np. czwartek po 16:00"/></label>
        <div hidden><input name="website" tabIndex={-1} autoComplete="off" aria-label="Pole pozostaje puste"/></div>
        <button className="booking" type="submit" disabled={sending}>{sending ? 'Wysyłanie…' : 'Wyślij prośbę o rozmowę'}</button>
        <p role="status" className={feedback?.error ? 'contact-form-error' : undefined}>{feedback?.text}</p>
        <p className="contact-form-privacy">Termin potwierdzę po otrzymaniu zgłoszenia. <a href="/polityka-prywatnosci/">Polityka prywatności</a>.</p>
      </form>
    </dialog>
  </>;
}
