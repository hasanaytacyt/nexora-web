'use client';
import { useState } from 'react';
import { content, type Language } from '../lib/content';
import styles from './QuoteBuilder.module.css';
export default function QuoteBuilder({ language }: { language: Language }) {
  const t = content[language];
  const [service, setService] = useState(0);
  const [extras, setExtras] = useState<number[]>([]);
  const [name, setName] = useState('');
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState('');
  const summary = [name, t.serviceItems[service][0], ...extras.map(i => t.extras[i]), details].filter(Boolean).join('\n');
  function sendEmail() {
    const subject = language === 'tr' ? `Proje talebi: ${name.trim()}` : `Project request: ${name.trim()}`;
    const body = summary.replace(/\r?\n/g, '\r\n');
    window.location.href = `mailto:hasanwebhizmetleri@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  async function copy() {
    try { await navigator.clipboard.writeText(summary); setStatus(t.copied); }
    catch { setStatus(language === 'tr' ? 'Metni elle kopyalayın.' : 'Copy the text manually.'); }
  }
  return <section id="quote"><h2>{t.quote}</h2><div className={styles.layout}>
    <div className={styles.fields}>
      <label>{t.name}<input value={name} onChange={e => setName(e.target.value)} /></label>
      <label>{t.nav[0]}<select value={service} onChange={e => setService(Number(e.target.value))}>{t.serviceItems.map(([title], i) => <option key={i} value={i}>{title}</option>)}</select></label>
      <fieldset><legend>{language === 'tr' ? 'Ek özellikler' : 'Extras'}</legend>{t.extras.map((extra, i) => <label key={i} className={styles.check}><input type="checkbox" checked={extras.includes(i)} onChange={e => setExtras(old => e.target.checked ? [...old, i] : old.filter(x => x !== i))}/>{extra}</label>)}</fieldset>
      <label>{t.details}<textarea rows={4} value={details} onChange={e => setDetails(e.target.value)} /></label>
    </div>
    <div className="panel"><h3>{language === 'tr' ? 'Talep özeti' : 'Request summary'}</h3><pre className={styles.summary}>{summary}</pre><button className="primary" onClick={copy}>{t.copy}</button><p><button type="button" className="primary" disabled={!name.trim() || !details.trim()} onClick={sendEmail}>{language === 'tr' ? 'E-posta ile talep gönder' : 'Send request by email'}</button></p><p aria-live="polite">{status}</p><small>{language === 'tr' ? 'Proje adını ve açıklamasını doldurun. E-posta uygulamanızda bir taslak açılır; göndermek için uygulamadaki Gönder düğmesine basın. Uygulama açılmazsa talebi kopyalayıp hasanwebhizmetleri@gmail.com adresine gönderin. Kişisel veya hassas bilgiler eklemeyin.' : 'Enter a project name and description. Your email app opens a draft; press Send there. If no app opens, copy the request and email hasanwebhizmetleri@gmail.com. Do not include personal or sensitive information.'}</small></div>
  </div></section>;
}
