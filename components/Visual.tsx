export default function Visual({ variant }: { variant: number }) {
  return (
    <div className={`visual visual-${variant % 4}`} aria-hidden="true">
      <div className="visual-grid" />
      {variant % 4 === 0 ? <div className="browser-art"><div className="browser-bar">● ● ●</div><div className="browser-body"><div><i/><i/><i/><b>↗</b></div><div className="orb"/></div></div> :
       variant % 4 === 1 ? <div className="dashboard-art"><aside>▦<br/>◫<br/>◎</aside><div><small>OVERVIEW</small><div className="bars">{[32, 60, 45, 82, 64, 95, 76].map((h,i) => <i key={i} style={{height: `${h}%`}}/>)}</div><div className="metric">01 / DATA</div></div></div> :
       variant % 4 === 2 ? <div className="layers-art">{[0,1,2].map(i => <div key={i} style={{'--layer': i} as React.CSSProperties}><span>+</span><i/><i/></div>)}</div> :
       <div className="code-art"><small>● SYSTEM / CHECK</small><pre>{'function improve() {\n  analyze();\n  optimize();\n  validate();\n}'}</pre><span>✓ READY</span></div>}
      <span className="visual-index">0{variant + 1} / INTERFACE</span>
    </div>
  );
}
