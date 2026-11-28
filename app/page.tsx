'use client';
import { useEffect, useState } from 'react';
import { Moon, Sun, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { brand, content, type Language } from '../lib/content';
import Scene from '../components/Scene';
import QuoteBuilder from '../components/QuoteBuilder';
import { Services, Projects, Process, About } from '../components/Sections';
const anchors = ['services', 'projects', 'process', 'quote'];
export default function Home() {
  const [language, setLanguage] = useState<Language>('tr');
  const [light, setLight] = useState(false);
  const reduced = useReducedMotion();
  const t = content[language];
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  return <div className={light ? 'site light' : 'site'}>
    <header><a className="brand" href="#top">{brand}<span>.</span></a><nav>{t.nav.map((item, i) => <a key={i} href={'#'+anchors[i]}>{item}</a>)}</nav><div className="controls"><button onClick={() => setLanguage(language === 'tr' ? 'en' : 'tr')}>{language === 'tr' ? 'EN' : 'TR'}</button><button aria-label={language === 'tr' ? 'Temayı değiştir' : 'Change theme'} onClick={() => setLight(!light)}>{light ? <Moon size={18}/> : <Sun size={18}/>}</button></div></header>
    <main id="top"><section className="hero"><motion.div initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><small>{t.eyebrow}</small><h1>{t.headline}</h1><p>{t.intro}</p><a className="primary" href="#quote">{t.cta} <ArrowUpRight size={18}/></a></motion.div><Scene/></section>
      <Services language={language}/><Projects language={language}/><Process language={language}/><About language={language}/><QuoteBuilder language={language}/>
    </main><footer><strong>{brand}</strong><span>{t.footer}</span></footer>
  </div>;
}
