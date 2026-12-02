import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, LayoutTemplate, Menu, MonitorSmartphone, RefreshCcw, Sparkles, X } from 'lucide-react'
import './App.css'
import { WHATSAPP_ENQUIRY_URL } from './config/whatsapp.js'

const navItems = [['Home','home'],['Our Work','work'],['Services','services'],['About','about'],['Contact','contact']]
const CURRENT_YEAR = new Date().getFullYear()

const projects = [
  {number:'01',name:'The Grand Estate',category:'Hospitality / Banquets',description:'An elegant website concept for a hospitality destination made for celebrations.',url:'https://the-grand-estate-demo.vercel.app/',preview:'/assets/grand-estate-homepage.png'},
  {number:'02',name:'Magicmania Events & Exhibitions',category:'Event Management',description:'A considered digital concept for planning events and creating memorable experiences.',url:'https://event-planner-website-psi.vercel.app/',preview:'/assets/magicmania-homepage.png'},
  {number:'03',name:'Noir Auto Studio',category:'Automotive / Car Detailing',description:'A refined automotive website concept focused on detailing and paint protection.',url:'https://noir-auto-studio-steel.vercel.app/',preview:'/assets/noir-auto-homepage.png'},
]

const services = [
  {number:'01',title:'Website Design',text:'Bespoke layouts and intuitive journeys aligned with your brand.',icon:LayoutTemplate},
  {number:'02',title:'Website Development',text:'Responsive, accessible builds on a clean modern foundation.',icon:Code2},
  {number:'03',title:'Business Websites',text:'Clear service pages that build credibility and invite enquiries.',icon:MonitorSmartphone},
  {number:'04',title:'Website Redesign',text:'Thoughtful updates that bring outdated websites up to date.',icon:RefreshCcw},
]

const process = [
  ['01','Discover','Understand the business, audience and objectives.'],
  ['02','Strategise','Define the structure, design direction and functionality.'],
  ['03','Design','Create a custom visual experience around the brand.'],
  ['04','Develop','Build and optimise the complete website.'],
  ['05','Launch','Test, deploy and deliver the finished experience.'],
]

function Brand({dark=false}) {
  return (
    <a className={`brand ${dark?'brand-dark':''}`} href="#home" aria-label="Blueprint Digital home">
      <span className="brand-logo-frame">
        <img className="brand-logo" src="/assets/blueprint-digital-logo.png" alt="Blueprint Digital" />
      </span>
    </a>
  )
}

function Navbar() {
  const [open,setOpen]=useState(false)
  const [scrolled,setScrolled]=useState(false)
  const [activeId,setActiveId]=useState('home')
  useEffect(()=>{
    const onScroll=()=>setScrolled(window.scrollY>24)
    onScroll(); window.addEventListener('scroll',onScroll,{passive:true})
    return ()=>window.removeEventListener('scroll',onScroll)
  },[])
  useEffect(()=>{
    if(!('IntersectionObserver' in window))return undefined
    const observer=new IntersectionObserver((entries)=>{
      const current=entries
        .filter((entry)=>entry.isIntersecting)
        .sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)[0]
      if(current)setActiveId(current.target.id)
    },{rootMargin:'-22% 0px -62% 0px',threshold:0})
    navItems.forEach(([,id])=>{const section=document.getElementById(id);if(section)observer.observe(section)})
    return ()=>observer.disconnect()
  },[])
  useEffect(()=>{
    document.body.classList.toggle('menu-open',open)
    const onKey=(event)=>event.key==='Escape'&&setOpen(false)
    window.addEventListener('keydown',onKey)
    return ()=>{document.body.classList.remove('menu-open');window.removeEventListener('keydown',onKey)}
  },[open])
  return (
    <>
      <header className={`navbar ${scrolled?'navbar-scrolled':''}`}>
        <Brand/>
        <nav className="nav-links" aria-label="Primary navigation">{navItems.map(([label,id])=><a key={id} href={`#${id}`} aria-current={activeId===id?'location':undefined}>{label}</a>)}</nav>
        <a className="nav-cta" href="#contact">Start a Project <ArrowUpRight size={15}/></a>
        <button className="menu-toggle" type="button" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </header>
      <AnimatePresence>{open&&(
        <motion.div className="mobile-menu" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
          <nav aria-label="Mobile navigation">
            {navItems.map(([label,id],index)=><motion.a key={id} href={`#${id}`} aria-current={activeId===id?'location':undefined} onClick={()=>setOpen(false)} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:index*.06}}><span>0{index+1}</span>{label}<ArrowRight size={20}/></motion.a>)}
            <a className="mobile-cta" href="#contact" onClick={()=>setOpen(false)}>Start a Project <ArrowUpRight size={18}/></a>
          </nav>
        </motion.div>
      )}</AnimatePresence>
    </>
  )
}

function HeroComposition(){
  const reduce=useReducedMotion()
  return (
    <motion.div className="hero-composition" initial={false} animate={{opacity:1,x:0}} transition={{delay:.75,duration:1}}>
      <motion.div className="blueprint-grid" animate={reduce?undefined:{y:[0,-8,0]}} transition={{duration:7,repeat:Infinity,ease:'easeInOut'}}>
        <div className="browser-shell">
          <div className="browser-bar"><span/><span/><span/><b>BLUEPRINT / 04</b></div>
          <div className="browser-canvas">
            <div className="canvas-index">BD—26</div>
            <div className="canvas-copy"><span>Digital experience</span><strong>DESIGN<br/>WITH <em>INTENT.</em></strong></div>
            <div className="canvas-orb"><i/><i/></div>
          </div>
        </div>
        <motion.div className="floating-card card-one" animate={reduce?undefined:{y:[0,10,0]}} transition={{duration:5,repeat:Infinity}}>Strategy <ArrowUpRight/></motion.div>
        <motion.div className="floating-card card-two" animate={reduce?undefined:{y:[0,-9,0]}} transition={{duration:6,repeat:Infinity}}>01 — 05</motion.div>
      </motion.div>
    </motion.div>
  )
}

function Hero(){
  return (
    <section className="hero" id="home">
      <div className="hero-grid" aria-hidden="true"/>
      <div className="hero-inner">
        <div className="hero-copy">
          <motion.p className="eyebrow" initial={false} animate={{opacity:1,y:0}}>Independent digital studio / 2026</motion.p>
          <h1 aria-label="We build digital experiences that move businesses forward">
            {['WE BUILD','DIGITAL EXPERIENCES','THAT MOVE'].map((line)=><span className="title-line" key={line}><motion.span initial={false} animate={{y:0}}>{line}</motion.span></span>)}
            <span className="title-line title-accent"><motion.span initial={false} animate={{y:0}}>BUSINESSES FORWARD.</motion.span></span>
          </h1>
          <motion.div className="hero-bottom" initial={false} animate={{opacity:1,y:0}}>
            <p>Strategic design. Thoughtful development.<br/>Digital experiences built to help ambitious businesses grow.</p>
            <div className="hero-actions"><a className="button button-blue" href="#contact">Start a Project <ArrowUpRight size={17}/></a><a className="text-link" href="#work">Explore Our Work <ArrowDown size={15}/></a></div>
          </motion.div>
        </div>
        <HeroComposition/>
      </div>
      <div className="hero-meta"><span>DESIGN / DEVELOPMENT / DIGITAL</span><span>INDEPENDENT CREATIVE STUDIO</span></div>
    </section>
  )
}

function Intro(){
  return (
    <section className="intro section-pad" id="about">
      <motion.div className="section-kicker" initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}}><span>01</span><i/>ABOUT THE STUDIO</motion.div>
      <div className="intro-layout">
        <motion.h2 initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.5}}>GOOD DESIGN ISN'T JUST HOW IT <em>LOOKS.</em><br/>IT'S HOW IT <em>WORKS.</em></motion.h2>
        <motion.div className="intro-copy" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><p>Blueprint Digital combines strategic thinking, visual design and development to create websites that establish credibility and help businesses generate enquiries.</p><a className="line-link" href="#services">Discover our approach <ArrowRight size={16}/></a></motion.div>
      </div>
    </section>
  )
}

function Projects(){
  const [activeIndex,setActiveIndex]=useState(0)
  const touchStartX=useRef(null)
  const reduceMotion=useReducedMotion()
  const activeProject=projects[activeIndex]
  const showPrevious=()=>setActiveIndex((index)=>(index-1+projects.length)%projects.length)
  const showNext=()=>setActiveIndex((index)=>(index+1)%projects.length)
  const handleKeyDown=(event)=>{
    if(event.key==='ArrowLeft'){event.preventDefault();showPrevious()}
    if(event.key==='ArrowRight'){event.preventDefault();showNext()}
  }
  const handleTouchEnd=(event)=>{
    if(touchStartX.current===null)return
    const distance=touchStartX.current-event.changedTouches[0].clientX
    if(Math.abs(distance)>45)(distance>0?showNext:showPrevious)()
    touchStartX.current=null
  }

  return (
    <section className="work section-pad" id="work">
      <div className="section-heading"><div><div className="section-kicker light"><span>02</span><i/>SELECTED PROJECTS</div><h2>SELECTED <em>CONCEPTS.</em></h2></div><p>Independent website concepts, presented as they were designed to be experienced.</p></div>
      <div className="portfolio-gallery" role="region" tabIndex={0} aria-roledescription="carousel" aria-label="Website concept gallery" onKeyDown={handleKeyDown}>
      <div className="gallery-stage" onTouchStart={(event)=>{touchStartX.current=event.touches[0].clientX}} onTouchEnd={handleTouchEnd} onTouchCancel={()=>{touchStartX.current=null}}>
          <div className="gallery-browser" aria-live="polite">
            <div className="gallery-browser-bar"><div className="browser-dots"><i/><i/><i/></div><span>{activeProject.name}</span><b>LIVE CONCEPT</b></div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={activeProject.preview}
                className="gallery-screenshot"
                src={activeProject.preview}
                alt={`${activeProject.name} homepage preview`}
                loading="lazy"
                initial={reduceMotion?{opacity:1}:{opacity:0,x:24,scale:1.015}}
                animate={{opacity:1,x:0,scale:1}}
                exit={reduceMotion?{opacity:1}:{opacity:0,x:-18,scale:.99}}
                transition={{duration:reduceMotion?0:.45,ease:[.22,1,.36,1]}}
              />
            </AnimatePresence>
          </div>
        </div>
        <motion.div className="gallery-details" key={activeProject.name} initial={reduceMotion?false:{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:reduceMotion?0:.35,delay:reduceMotion?0:.12}}>
          <div className="gallery-project-meta"><span>{activeProject.number} / 03</span><span>WEBSITE CONCEPT</span></div>
          <h3>{activeProject.name}</h3>
          <p className="gallery-category">{activeProject.category}</p>
          <p className="gallery-description">{activeProject.description}</p>
          <a className="gallery-live-link" href={activeProject.url} target="_blank" rel="noopener noreferrer">Explore Live Demo <ArrowUpRight size={17}/></a>
        </motion.div>
        <div className="gallery-controls">
          <div className="gallery-pagination" role="group" aria-label="Choose a project">
            {projects.map((project,index)=><button key={project.number} type="button" className={`gallery-indicator${index===activeIndex?' is-active':''}`} aria-label={`Show ${project.name}`} aria-pressed={index===activeIndex} onClick={()=>setActiveIndex(index)}><span/></button>)}
          </div>
          <div className="gallery-count" aria-live="polite"><span>{activeProject.number}</span><i/>03</div>
          <div className="gallery-arrows">
            <button type="button" onClick={showPrevious} aria-label="Previous project"><ArrowRight className="arrow-previous" size={18}/></button>
            <button type="button" onClick={showNext} aria-label="Next project"><ArrowRight size={18}/></button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Services(){
  return (
    <section className="services section-pad" id="services">
      <motion.div className="section-kicker" initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}}><span>03</span><i/>OUR SERVICES</motion.div>
      <div className="services-heading"><h2>BUILT AROUND<br/>YOUR <em>BUSINESS.</em></h2><p>From the first strategic conversation to the final line of code, every decision supports the same goal: a better digital experience.</p></div>
      <div className="service-grid">{services.map((service)=>{
        const Icon=service.icon
        return <motion.article className="service-card" key={service.title} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}} whileHover={{y:-6}}><div className="service-top"><span>{service.number}</span><Icon size={25} strokeWidth={1.25}/></div><h3>{service.title}</h3><p>{service.text}</p><ArrowUpRight className="service-arrow" size={18}/></motion.article>
      })}</div>
    </section>
  )
}

function Why(){
  const items=[
    ['Custom-designed experiences','Built around the brand, audience and business—not a template.'],
    ['Mobile-first approach','Considered for the screens and contexts people use every day.'],
    ['Thoughtful UI/UX','Clear hierarchy, purposeful interaction and intuitive journeys.'],
    ['Modern development','A clean, maintainable foundation using current technologies.'],
    ['Performance and usability','Fast-loading pages and accessible, practical interactions.'],
    ['Business-focused functionality','Features chosen to support real objectives and enquiries.'],
  ]
  return (
    <section className="why">
      <motion.div className="why-panel" initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}}><div className="section-kicker light"><span>04</span><i/>WHY BLUEPRINT</div><h2>MORE THAN<br/>JUST A <em>WEBSITE.</em></h2><div className="why-orbit"><span>BD</span><Sparkles/></div></motion.div>
      <div className="why-list">{items.map(([title,text],index)=><motion.div className="why-item" key={title} initial={{opacity:0,x:20}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:index*.04}}><span>0{index+1}</span><div><h3>{title}</h3><p>{text}</p></div></motion.div>)}</div>
    </section>
  )
}

function Process(){
  return (
    <section className="process section-pad">
      <div className="section-kicker"><span>05</span><i/>OUR PROCESS</div>
      <div className="process-heading"><h2>ONE CLEAR<br/><em>PATH FORWARD.</em></h2><p>A collaborative process with enough structure to keep the work focused and enough flexibility to make it exceptional.</p></div>
      <div className="process-line">{process.map(([number,title,text],index)=><motion.article key={title} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:index*.08}}><div className="process-dot"><span>{number}</span></div><h3>{title}</h3><p>{text}</p></motion.article>)}</div>
    </section>
  )
}

function Contact(){
  return (
    <section className="contact section-pad" id="contact" aria-labelledby="contact-title">
      <motion.div className="contact-content" initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
        <div className="section-kicker light"><span>06</span><i/>YOUR NEXT STEP</div>
        <h2 id="contact-title">LET'S BUILD<br/>SOMETHING <em>GREAT.</em></h2>
        <p>Tell us about your business and the website you have in mind. We’d love to hear what you’re looking to build.</p>
        <motion.a className="whatsapp-cta" href={WHATSAPP_ENQUIRY_URL} target="_blank" rel="noopener noreferrer" whileHover={{y:-3}} whileTap={{scale:.98}}>
          <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.04 2.67A13.26 13.26 0 0 0 4.68 22.77L3 29l6.39-1.67A13.28 13.28 0 1 0 16.04 2.67Zm0 24.13c-2.02 0-4-.54-5.73-1.57l-.41-.24-3.79.99 1.01-3.69-.27-.42a10.81 10.81 0 1 1 9.19 4.93Zm5.94-8.1c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.97-2.36-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.28.16.21 2.25 3.43 5.45 4.81.76.33 1.35.53 1.81.68.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.16-1.51.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z"/></svg>
          <span>Chat on WhatsApp</span><ArrowUpRight size={18}/>
        </motion.a>
        <span className="contact-note">A direct conversation, focused on your next website.</span>
      </motion.div>
    </section>
  )
}

function Footer(){
  return (
    <footer className="footer">
      <div className="footer-top"><div><Brand dark/><p>Premium digital experiences for ambitious businesses.</p></div><div><span>NAVIGATION</span><a href="#home">Home</a><a href="#work">Our Work</a><a href="#services">Services</a><a href="#about">About</a></div><div><span>SERVICES</span><a href="#services">Website Design</a><a href="#services">Development</a><a href="#services">Business Websites</a><a href="#services">Redesign</a></div><div><span>CONTACT</span><a href={WHATSAPP_ENQUIRY_URL} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowUpRight size={14}/></a><p>Start a conversation about your next website.</p></div></div>
      <div className="footer-bottom"><span>© {CURRENT_YEAR} Blueprint Digital</span><span>DESIGN WITH INTENT. BUILD WITH PURPOSE.</span><a href="#home">BACK TO TOP ↑</a></div>
    </footer>
  )
}

export default function App(){return <MotionConfig reducedMotion="user"><Navbar/><main><Hero/><Intro/><Projects/><Services/><Why/><Process/><Contact/></main><Footer/></MotionConfig>}
