import { Code2, Layers, PenTool, Wrench } from 'lucide-react';
import { content, type Language } from '../lib/content';
import { details } from '../lib/details';
import InteractiveCard from './InteractiveCard';
import Visual from './Visual';

const icons = [Code2, Layers, PenTool, Wrench];

export function Services({ language }: { language: Language }) {
  const t = content[language];
  const d = details[language];
  return (
    <section id="services">
      <small>01 / SERVICES</small><h2>{t.services}</h2><p className="section-intro">{d.serviceIntro}</p>
      <div className="cards service-grid">
        {t.serviceItems.map(([title, description], i) => {
          const Icon = icons[i];
          return <InteractiveCard key={title}><Visual variant={i}/><div className="card-copy"><Icon size={24}/><h3>{title}</h3><p>{description} {d.services[i][0]}</p><small>{d.services[i][1]}</small></div></InteractiveCard>;
        })}
      </div>
    </section>
  );
}

export function Projects({ language }: { language: Language }) {
  const t = content[language];
  const d = details[language];
  return <section id="projects"><small>02 / SELECTED CONCEPTS</small><h2>{t.projects}</h2><p className="section-intro">{d.projectsIntro}</p><div className="cards projects">{t.projectItems.map(([title, description], i) => <InteractiveCard key={title}><Visual variant={i}/><div className="card-copy"><small>CONCEPT / 0{i+1}</small><h3>{title}</h3><p>{description}. {d.projects[i]}</p></div></InteractiveCard>)}</div></section>;
}

export function Process({ language }: { language: Language }) {
  const t = content[language];
  const d = details[language];
  return <section id="process"><small>03 / WORKFLOW</small><h2>{t.process}</h2><div className="cards">{t.steps.map((step, i) => <InteractiveCard key={step}><div className="card-copy"><small>0{i+1}</small><h3>{step}</h3><p>{d.steps[i]}</p></div></InteractiveCard>)}</div></section>;
}

export function About({ language }: { language: Language }) {
  const d = details[language];
  return <section id="about" className="about"><div><small>04 / ABOUT</small><h2>{d.aboutTitle}</h2><p>{d.about}</p></div><div className="tech-stack">{['TypeScript','React','Next.js','CSS','Three.js','GitHub'].map(tech => <span key={tech}>{tech}</span>)}</div></section>;
}
