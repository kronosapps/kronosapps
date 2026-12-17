import { useEffect, useRef, useState } from 'react'

const products = [
  { id:'evntkala', title:'evntkāla (evntकाल)', tagline:'Cross-platform Web & Mobile · Time-Keeping', status:'LIVE', categories:['web','mobile'], span:'wide', version:'v2.4.0',
    summary:'Precision time-keeping and countdown timer app with vanity brand prefixes, 8-character invite codes, and 3-way handshake access controls.',
    description:'Designed for studios, event organizers, and teams where every second matters. evntkāla merges minimalist horology aesthetics with secure, real-time synchronized countdowns across desktop and mobile.',
    features:['Custom vanity brand prefixes for shared event timers','8-character invite codes for frictionless private room access','3-way handshake access control to verify authorized participants','Zero-drift synchronized countdowns across web and mobile clients'],
    stack:['Next.js','Flutter','Supabase','Realtime WS'] },
  { id:'todo-dot', title:'ToDo•', tagline:'Mobile (iOS & Android) · Productivity', status:'BETA', categories:['mobile'], span:'narrow', version:'v1.2.0',
    summary:'Minimalist task manager featuring an interactive animated cat companion perched on the Dynamic Island that adapts seamlessly to light and dark modes.',
    description:'A calm, tactile daily task list that refuses to overwhelm you. ToDo• pairs rapid gesture-driven task entry with a subtle animated cat companion that reacts as you complete your day.',
    features:['Interactive animated cat companion on the Dynamic Island','Adaptive light and dark modes with crisp high-contrast ink','Ultra-fast swipe actions for defer, complete, and focus','Local-first storage with instant cold-start launch'],
    stack:['Flutter','Dart','SwiftUI Widget','Local DB'] },
  { id:'irl', title:'IRL (In Real Life)', tagline:'Mobile & Web · Social Coordination', status:'LIVE', categories:['mobile','web'], span:'narrow', version:'v1.6.1',
    summary:'A distraction-free coordination tool for organizing real-world group outings—from bowling to treks—with integrated event discussion boards.',
    description:'Built to replace chaotic group chat threads. IRL keeps every outing scoped to a single clean card with RSVP states, itinerary checkpoints, and a dedicated discussion board.',
    features:['Focused event cards for treks, dinners, games, and weekend trips','Integrated per-event discussion boards free of algorithmic feeds','Clean RSVP and timing polls with minimal notifications','Shareable web invite links requiring zero heavy onboarding'],
    stack:['Next.js','Flutter','Supabase','Tailwind'] },
  { id:'idle-tycoon', title:'Idle Tycoon Engine', tagline:'Mobile Game · Flutter', status:'BUILDING', categories:['mobile','building'], span:'wide', version:'v0.8.3',
    summary:'An offline-first idle business tycoon experience built with real-time hourly income loops, clicker boosters, and Tier 1-to-Tier 2 merger progressions.',
    description:'An independent simulation engine combining crisp minimalist UI with deep economic progression loops. Runs reliably offline and calculates accurate elapsed earnings the moment you return.',
    features:['Offline-first architecture with accurate real-time hourly income loops','Tactile clicker boosters and active multiplier windows','Tier 1-to-Tier 2 business merger progression trees','60fps lightweight rendering built directly on Flutter'],
    stack:['Flutter','Dart','State Engine','Offline Sync'] },
]

function Logo({ small=false, accent=false }) {
  return <svg className={`kronos-svg ${small?'logo-small':''} ${accent?'accent-active':''}`} viewBox="0 0 200 200" fill="none" aria-label="Kronos Apps Logo">
    <rect x="35" y="40" width="160" height="120" stroke="currentColor" strokeWidth="9" strokeLinejoin="miter"/>
    <polyline points="91,67 58,100 91,133" stroke="currentColor" strokeWidth="9" strokeLinecap="square" strokeLinejoin="miter"/>
    <g stroke="currentColor" strokeWidth="9" strokeLinecap="square" strokeLinejoin="miter"><polyline points="119.5,131.5 142,71.5 161.5,110.5"/><line className="logo-accent-foot" x1="169.75" y1="127" x2="172" y2="131.5"/></g>
  </svg>
}
function ArrowIcon(){ return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>}

function AntigravityCanvas(){
  const ref=useRef(null)
  useEffect(()=>{
    const canvas=ref.current, ctx=canvas.getContext('2d')
    let width=0,height=0,frame,particles=[],mouse={x:-9999,y:-9999}
    const resize=()=>{ const rect=canvas.parentElement.getBoundingClientRect(); width=rect.width;height=rect.height;const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);const count=Math.min(58,Math.floor(width*height/16000));particles=Array.from({length:count},(_,i)=>({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,radius:Math.random()*2.1+1.1,isAccent:i%7===0,isSquare:i%5===0}))}
    const animate=()=>{ctx.clearRect(0,0,width,height);const dark=document.documentElement.classList.contains('dark');particles.forEach(p=>{const dx=p.x-mouse.x,dy=p.y-mouse.y,dist=Math.sqrt(dx*dx+dy*dy);if(dist<130&&dist>0){const force=(130-dist)/130;p.x+=(dx/dist)*force*2.2;p.y+=(dy/dist)*force*2.2}p.x+=p.vx;p.y+=p.vy;if(p.x<-10)p.x=width+10;if(p.x>width+10)p.x=-10;if(p.y<-10)p.y=height+10;if(p.y>height+10)p.y=-10;ctx.fillStyle=p.isAccent?'rgba(243,112,30,.8)':(dark?'rgba(220,220,220,.28)':'rgba(51,51,51,.28)');if(p.isSquare){const s=p.radius*1.9;ctx.fillRect(p.x-s/2,p.y-s/2,s,s)}else{ctx.beginPath();ctx.arc(p.x,p.y,p.radius,0,Math.PI*2);ctx.fill()}});frame=requestAnimationFrame(animate)}
    const move=e=>{const rect=canvas.getBoundingClientRect();mouse.x=e.clientX-rect.left;mouse.y=e.clientY-rect.top},leave=()=>{mouse.x=-9999;mouse.y=-9999}
    resize();animate();window.addEventListener('resize',resize);canvas.parentElement.addEventListener('mousemove',move);canvas.parentElement.addEventListener('mouseleave',leave)
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',resize);canvas.parentElement.removeEventListener('mousemove',move);canvas.parentElement.removeEventListener('mouseleave',leave)}
  },[])
  return <canvas ref={ref} className="antigravity-canvas"/>
}
function Reveal({children,className='',style}){const ref=useRef(null);useEffect(()=>{const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});if(ref.current)observer.observe(ref.current);return()=>observer.disconnect()},[]);return <div ref={ref} className={`reveal ${className}`} style={style}>{children}</div>}

export default function App(){
  const [theme,setTheme]=useState(()=>localStorage.getItem('kronos-theme')||'light')
  const [filter,setFilter]=useState('all'),[selected,setSelected]=useState(null)
  const [clock,setClock]=useState('--:--:-- IST'),[inquiry,setInquiry]=useState('Product Feedback')
  const [error,setError]=useState(false),[toast,setToast]=useState('')
  useEffect(()=>{document.documentElement.classList.toggle('dark',theme==='dark');localStorage.setItem('kronos-theme',theme)},[theme])
  useEffect(()=>{const update=()=>setClock(new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date())+' IST');update();const timer=setInterval(update,1000);return()=>clearInterval(timer)},[])
  useEffect(()=>{if(!selected)return;const close=e=>{if(e.key==='Escape')setSelected(null)};document.body.style.overflow='hidden';document.addEventListener('keydown',close);return()=>{document.body.style.overflow='';document.removeEventListener('keydown',close)}},[selected])
  const visible=filter==='all'?products:products.filter(p=>p.categories.includes(filter))
  const submit=e=>{e.preventDefault();const data=new FormData(e.currentTarget),name=String(data.get('name')||'').trim(),email=String(data.get('email')||'').trim(),message=String(data.get('message')||'').trim();if(!name||!message||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setError(true);return}setError(false);e.currentTarget.reset();setToast(`${inquiry} sent — thanks, ${name}!`);setTimeout(()=>setToast(''),4000)}
  return <>
    <header className="site-header"><div className="header-inner">
      <a href="#top" className="logo-trigger brand"><Logo/><div className="wordmark"><strong>KRONOS APPS</strong><span>PRODUCT STUDIO</span></div></a>
      <nav className="main-nav"><a href="#products">Products</a><a href="#philosophy">Philosophy</a><a href="#contact">Contact</a></nav>
      <div className="header-actions"><button className="icon-button" type="button" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label="Toggle theme">{theme==='dark'?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>}</button><a href="#products" className="explore-button"><span>Explore Apps</span><i/></a></div>
    </div></header>
    <main id="top">
      <section className="hero dot-grid"><AntigravityCanvas/><div className="hero-content"><div className="hero-logo"><Logo accent/></div><div className="status-badge"><i/><span>Independent Studio · Hyderabad, IN</span></div><h1>Crafting <em>weightless</em> software for everyday time.</h1><p>Kronos Apps is a product-development-focused studio engineering minimalist mobile and web applications built for speed, clarity, and enduring utility.</p><div className="hero-actions"><a href="#products" className="primary-button">View Products <ArrowIcon/></a><a href="#contact" className="secondary-button">Get in Touch</a></div><div className="hero-specs"><span>04 Active Products</span><b>/</b><span>iOS · Android · Web</span><b>/</b><span>Est. Product-First</span></div></div></section>
      <section id="products" className="section products-section"><Reveal className="section-heading-row"><div><span className="eyebrow">01 / Product Suite</span><h2>Built &amp; shipped in-house.</h2><p>Every application is designed from first principles—focused utility, clean geometric interfaces, and zero unnecessary noise. Click any card to inspect specs.</p></div><div className="filter-tabs" role="tablist">{['all','mobile','web','building'].map(item=><button key={item} type="button" className={filter===item?'active':''} onClick={()=>setFilter(item)}>{item==='all'?'All':item==='building'?'In Dev':item}</button>)}</div></Reveal>
        <div className="products-grid">{visible.map(p=><article key={p.id} className={`product-card ${filter==='all'?p.span:'filtered'} surface-card`} role="button" tabIndex="0" onClick={()=>setSelected(p)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' ')setSelected(p)}}><div><div className="card-top"><span className={`status ${p.status==='LIVE'?'live':''}`}><i/>{p.status}</span><span className="version">{p.version}</span></div><h3>{p.title}</h3><p className="tagline">{p.tagline}</p><p className="summary">{p.summary}</p></div><div className="card-bottom"><div className="stack-tags">{p.stack.slice(0,3).map(s=><span key={s}>{s}</span>)}</div><span className="spec-link">Specs <ArrowIcon/></span></div></article>)}</div>
      </section>
      <section id="philosophy" className="philosophy dot-grid hairline-section"><div className="section philosophy-inner"><Reveal className="philosophy-heading"><span className="eyebrow">02 / Philosophy</span><h2>Horology-inspired engineering.</h2><p>Like a well-calibrated timepiece, good software should feel effortless, quiet, and dependable.</p></Reveal><div className="pillars">{[['01','Focus','Product-First','We build and ship our own software first, focusing on craft, retention, and longevity over billable hours.'],['02','Design','Minimalist Utility','Zero clutter, high-contrast typography, and disciplined spatial rhythm across every screen and state.'],['03','Speed','Cross-Platform Speed','Native-feeling performance across iOS, Android, and the modern web using lean, modern architectures.']].map(([num,label,title,copy],i)=><Reveal key={num} className="pillar surface-card" style={{transitionDelay:`${i*80}ms`}}><div className="pillar-top"><strong>{num}</strong><span>{label}</span></div><div><h3>{title}</h3><p>{copy}</p></div></Reveal>)}</div></div></section>
      <section id="contact" className="section contact-section"><Reveal className="contact-card surface-card"><div className="contact-info"><div><span className="eyebrow">03 / Contact</span><h2>Start a conversation.</h2><p>We primarily build our own products, but we selectively partner on ambitious web and mobile builds.</p></div><div className="contact-details"><div><span>Direct Email</span><a href="mailto:hello@kronosapps.in">hello@kronosapps.in</a></div><div className="studio-meta"><div><span>Studio Base</span><strong>Hyderabad, India</strong></div><div><span>Local Time (IST)</span><strong className="mono">{clock}</strong></div></div></div></div>
        <form className="contact-form" onSubmit={submit} noValidate><div><label>Inquiry Type</label><div className="inquiry-pills">{['Product Feedback','Partnership','Select Build'].map(item=><button type="button" key={item} className={inquiry===item?'active':''} onClick={()=>setInquiry(item)}>{item}</button>)}</div></div><div className="form-row"><div><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" required placeholder="Your name"/></div><div><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" required placeholder="you@company.com"/></div></div><div><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows="4" required placeholder="Tell us about your idea, feedback, or project..."/></div><div className="form-submit">{error&&<span className="form-error">Please complete all fields with a valid email.</span>}<button type="submit" className="primary-button">Send Message <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg></button></div></form>
      </Reveal></section>
    </main>
    <footer className="footer hairline-section"><div className="footer-inner"><div className="footer-brand"><Logo small/><span>© 2026 Kronos Apps</span></div><nav><a href="#products">Products</a><a href="#philosophy">Philosophy</a><a href="#contact">Contact</a><a href="#top">Top ↑</a></nav></div></footer>
    {selected&&<div className="modal-backdrop" role="dialog" aria-modal="true" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><div className="modal-panel"><div className="modal-heading"><div><div className="modal-meta"><span className="status live"><i/>{selected.status}</span><span>{selected.version}</span></div><h3>{selected.title}</h3><p>{selected.tagline}</p></div><button type="button" className="icon-button" onClick={()=>setSelected(null)} aria-label="Close">×</button></div><p className="modal-description">{selected.description}</p><div className="modal-block"><h4>Key Capabilities</h4><ul>{selected.features.map(f=><li key={f}><i/>{f}</li>)}</ul></div><div className="modal-footer"><div><span>Stack</span><div className="modal-stack">{selected.stack.map(s=><b key={s}>{s}</b>)}</div></div><a href="#contact" className="primary-button" onClick={()=>setSelected(null)}>Inquire / Feedback</a></div></div></div>}
    {toast&&<div className="toast show"><i/><span>{toast}</span></div>}
  </>
}
