'use client';

import { useState, type FormEvent } from 'react';
import { content, type Language } from '../lib/content';
import styles from './QuoteBuilder.module.css';

const FORM_ENDPOINT = 'https://formspree.io/f/xrpqvarq';

export default function QuoteBuilder({ language }: { language: Language }) {
  const t = content[language];
  const tr = language === 'tr';

  const [service, setService] = useState(0);
  const [extras, setExtras] = useState<number[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  const summary = [
    name,
    t.serviceItems[service][0],
    ...extras.map(i => t.extras[i]),
    details
  ].filter(Boolean).join('\n');

  async function sendRequest(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (sending || !name.trim() || !details.trim()) return;

    if (FORM_ENDPOINT.includes('XXXXXXXX')) {
      setStatus(tr ? 'Gönderim henüz yapılandırılmadı.' : 'Form is not configured yet.');
      return;
    }

    setSending(true);
    setStatus(tr ? 'Talebiniz gönderiliyor...' : 'Sending your request...');

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          email: email,
          subject: `Proje talebi: ${name}`,
          project: name,
          service: t.serviceItems[service][0],
          extras: extras.map(i => t.extras[i]).join(', '),
          message: details
        })
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus(
        tr
          ? 'Talebiniz başarıyla gönderildi!'
          : 'Your request has been sent successfully!'
      );
    } catch {
      setStatus(
        tr
          ? 'Talep gönderilemedi. Lütfen tekrar deneyin.'
          : 'Unable to send your request. Please try again.'
      );
    } finally {
      setSending(false);
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setStatus(t.copied);
    } catch {
      setStatus(tr ? 'Metni elle kopyalayın.' : 'Copy the text manually.');
    }
  }

  return (
    <section id="quote">
      <h2>{t.quote}</h2>

      <form className={styles.layout} onSubmit={sendRequest}>
        <div className={styles.fields}>

          <label>
            {t.name}
            <input
              required
              maxLength={150}
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </label>

          <label>
            {tr ? 'E-posta adresiniz' : 'Your email address'}
            <input
              type="email"
              required
              maxLength={254}
              placeholder="ornek@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </label>

          <label>
            {t.nav[0]}
            <select
              value={service}
              onChange={e => setService(Number(e.target.value))}
            >
              {t.serviceItems.map(([title], i) => (
                <option key={i} value={i}>{title}</option>
              ))}
            </select>
          </label>

          <fieldset>
            <legend>{tr ? 'Ek özellikler' : 'Extras'}</legend>

            {t.extras.map((extra, i) => (
              <label key={i} className={styles.check}>
                <input
                  type="checkbox"
                  checked={extras.includes(i)}
                  onChange={e =>
                    setExtras(old =>
                      e.target.checked
                        ? [...old, i]
                        : old.filter(x => x !== i)
                    )
                  }
                />
                {extra}
              </label>
            ))}
          </fieldset>

          <label>
            {t.details}
            <textarea
              required
              rows={4}
              maxLength={3000}
              value={details}
              onChange={e => setDetails(e.target.value)}
            />
          </label>
        </div>

        <div className="panel">
          <h3>{tr ? 'Talep özeti' : 'Request summary'}</h3>

          <pre className={styles.summary}>{summary}</pre>

          <button
            type="button"
            className="primary"
            onClick={copy}
          >
            {t.copy}
          </button>

          <p>
            <button
              type="submit"
              className="primary"
              disabled={sending || !name.trim() || !email.trim() || !details.trim()}
            >
              {sending
                ? (tr ? 'Gönderiliyor...' : 'Sending...')
                : (tr ? 'Talebi gönder' : 'Send request')}
            </button>
          </p>

          <p role="status" aria-live="polite">{status}</p>

          <small>
            {tr
              ? 'Bilgileriniz talebinizi değerlendirmek için Formspree üzerinden iletilir. Hassas kişisel bilgiler paylaşmayın.'
              : 'Your information is submitted through Formspree to review your request. Do not share sensitive personal information.'}
          </small>
        </div>
      </form>
    </section>
  );
}
