import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Clock3, MapPin, Menu as MenuIcon, Phone, Search, X } from 'lucide-react';
import { menu } from './data/menu';

const address = '49 Louw Wepener Straat, Dan Pienaar, Bloemfontein, 9301';
const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
const pictures = [
  ['Dragon roll','photo-1579871494447-9811cf80d66c'],['Rainbow roll','photo-1579584425555-c3ce17fd4351'],['Salmon rose','photo-1553621042-f6e147245754'],['Salmon sashimi','photo-1579871494447-9811cf80d66c'],['Ramen','photo-1569718212165-3a8278d5f624'],['Dumplings','photo-1563245372-f21724e3856d'],['Sushi poke bowl','photo-1546069901-ba9599a7e63c']
] as string[][];
const photo = (id: string, width = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

function App() {
  const [active, setActive] = useState('Sushi');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState(0);
  const categories = Object.keys(menu);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filtered = useMemo(() => menu[active].map(s => ({ ...s, items: s.items.filter(i => `${i.name} ${s.title}`.toLowerCase().includes(query.toLowerCase())) })).filter(s => s.items.length), [active, query]);
  const go = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); };

  return <>
    <header className={`topbar ${scrolled ? 'topbar-solid' : ''}`}>
      <a className="brand" href="#home" aria-label="Fan Ta Stick home"><img src="/logo.png" alt="FAN TA STICK" /></a>
      <nav className={open ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
        {[["Our Story","story"],["Menu","menu"],["Favourites","favourites"],["Reviews","reviews"],["Contact","contact"]].map(([label,id])=><a key={id} onClick={()=>go(id)} href={`#${id}`}>{label}</a>)}
        <a className="mobile-call" href="tel:+27727713225">Call now <ArrowUpRight size={15}/></a>
      </nav>
      <div className="nav-right"><span className="open-pill"><i/> Open 24/7</span><a className="button button-red header-call" href="tel:+27727713225">Call now <ArrowUpRight size={15}/></a></div>
      <button className="menu-toggle" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<MenuIcon/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-photo"/><div className="hero-shade"/>
        <div className="hero-stamp"><span className="stamp-orbit">EST. ANYTIME · BLOEMFONTEIN ·</span><Clock3 size={21}/><b>24/7</b></div>
        <div className="hero-copy"><p className="eyebrow light"><span/> SUSHI BAR · CHINESE RESTAURANT</p><h1>SUSHI.<br/><em>ANYTIME.</em></h1><p className="hero-sub">Your cravings don’t follow a schedule.<br/>Neither do we.</p><div className="hero-actions"><button className="button button-red" onClick={()=>go('menu')}>Explore the menu <ArrowRight size={16}/></button><a className="button button-glass" href={directions} target="_blank" rel="noreferrer">Find us <MapPin size={16}/></a></div></div>
        <div className="hero-bottom"><span><b>Open 24 hours</b><br/>Every day of the week</span><span className="hero-scroll" onClick={()=>go('story')}>SCROLL TO EXPLORE <ArrowDown size={14}/></span><span className="hero-location">BLOEMFONTEIN, SOUTH AFRICA</span></div>
        <div className="hero-side">GOOD FOOD DOESN’T KEEP OFFICE HOURS</div>
      </section>

      <section className="story section-paper" id="story"><div className="story-image"><img src={photo('photo-1579871494447-9811cf80d66c',1200)} alt="Freshly prepared sushi rolls served on a dark plate"/><span className="image-caption">MADE FOR THE MOMENT</span><span className="story-number">01 <i/> ALWAYS OPEN</span></div><div className="story-copy"><p className="eyebrow"><span/> A LITTLE DIFFERENT</p><h2>Good food.<br/><em>Any hour.</em></h2><p>Some nights run late. Some mornings start early. Whenever the craving hits, there’s a seat waiting at Fan Ta Stick.</p><p>Sushi, Chinese favourites, dim sum and ramen — all in the heart of Bloemfontein, ready whenever you are.</p><button className="text-link" onClick={()=>go('menu')}>Find your favourite <ArrowRight size={17}/></button><span className="story-seal">FAN<br/>TA<br/>STICK<br/>✳</span></div></section>

      <section className="menu-section" id="menu"><div className="menu-head"><div><p className="eyebrow"><span/> SOMETHING FOR EVERY CRAVING</p><h2>The menu<span className="red-dot">.</span></h2></div><div className="original-links"><a className="original-link" href="/menu-sushi-original.png" target="_blank" rel="noreferrer">Sushi original <ArrowUpRight size={15}/></a><a className="original-link" href="/menu-chinese-original.png" target="_blank" rel="noreferrer">Chinese original <ArrowUpRight size={15}/></a></div></div>
        <div className="menu-controls"><div className="tabs" role="tablist" aria-label="Menu category">{categories.map(c=><button role="tab" aria-selected={active===c} className={active===c?'tab active-tab':'tab'} key={c} onClick={()=>{setActive(c);setQuery('')}}>{c}</button>)}</div><label className="search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a dish…" aria-label="Search dishes"/>{query&&<button aria-label="Clear search" onClick={()=>setQuery('')}><X size={14}/></button>}</label></div>
        <div className="menu-grid" key={active+query}>{filtered.length?filtered.map(s=><article className="menu-card" key={s.title}><div className="menu-card-top"><h3>{s.title}</h3>{s.note&&<span>{s.note}</span>}</div><div className="dish-list">{s.items.map(i=><div className="dish" key={i.name}><span>{i.name}</span><i/><b>R{i.price}</b></div>)}</div></article>):<p className="no-results">No dishes found. Try another search.</p>}</div>
        <p className="menu-footnote">All prices in South African Rand (ZAR). Menu details transcribed from the supplied menu images.</p>
      </section>

      <section className="favourites" id="favourites"><div className="favourites-bg"/><div className="favourites-head"><p className="eyebrow light"><span/> A FEW GOOD IDEAS</p><h2>Worth staying<br/><em>up for.</em></h2><p>Good picks for any hour. Ask us what you’re in the mood for.</p></div><div className="feature-stage"><button className="feature-arrow left" onClick={()=>setCurrent((current+6)%7)} aria-label="Previous dish">←</button>{Array.from({length:3},(_,offset)=>{const idx=(current+offset+6)%7;const [name,id]=pictures[idx];return <article className={`feature-card ${offset===1?'feature-center':''}`} key={`${idx}-${offset}`}><img src={photo(id,800)} alt={name}/><div className="feature-label"><span>FAN TA STICK PICK</span><b>{name}</b></div></article>})}<button className="feature-arrow right" onClick={()=>setCurrent((current+1)%7)} aria-label="Next dish">→</button></div><div className="feature-dots" aria-label="Featured dishes">{pictures.map((_,i)=><button key={i} aria-label={`Show featured dish ${i+1}`} className={i===current?'dot selected-dot':'dot'} onClick={()=>setCurrent(i)}/>)}</div><button className="text-link light-link" onClick={()=>go('menu')}>Explore the full menu <ArrowRight size={17}/></button></section>

      <section className="reviews section-paper" id="reviews"><div><p className="eyebrow"><span/> YOUR WORDS MATTER</p><h2>Been here?<br/><em>Tell us about it.</em></h2></div><div className="review-note"><div className="quote-mark">“</div><p>We’re always glad to hear from you. Your feedback helps us make every visit a little better.</p><a className="button button-dark" href={`https://www.google.com/search?q=${encodeURIComponent('Fan Ta Stick Bloemfontein reviews')}`} target="_blank" rel="noreferrer">Leave a review <ArrowUpRight size={15}/></a><small>Opens Google search for Fan Ta Stick reviews</small></div></section>

      <section className="always"><div className="always-mark">✳</div><p className="eyebrow light"><span/> THE NIGHT IS STILL YOUNG</p><h2>YOUR CRAVINGS<br/>NEVER SLEEP.<br/><em>NEITHER DO WE.</em></h2><div className="always-bottom"><strong>24 HOURS.<br/><span>7 DAYS.</span></strong><a href="tel:+27727713225" className="button button-cream">Call us now <Phone size={16}/></a></div></section>

      <section className="contact section-paper" id="contact"><div className="contact-heading"><p className="eyebrow"><span/> COME ON IN</p><h2>Find your<br/><em>way here.</em></h2></div><div className="contact-details"><div className="contact-row"><span>01 / CALL</span><a href="tel:+27727713225">072 771 3225 <ArrowUpRight size={17}/></a></div><div className="contact-row"><span>02 / VISIT</span><p>49 Louw Wepener Straat<br/>Dan Pienaar, Bloemfontein, 9301</p></div><div className="contact-row"><span>03 / HOURS</span><p><b className="green-dot"/> Open 24 hours, every day</p></div><a className="button button-red directions-button" href={directions} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16}/></a></div></section>
    </main>
    <footer className="footer"><div className="footer-main"><a href="#home" className="footer-logo"><img src="/logo.png" alt="FAN TA STICK"/></a><span>GOOD FOOD, ALL THROUGH THE NIGHT.</span><button className="back-top" onClick={()=>go('home')}>Back to top ↑</button></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Fan Ta Stick</span><div><a href="#story">Story</a><a href="#menu">Menu</a><a href="#contact">Contact</a></div><span>Made with care by <b>North Bound Digital</b></span></div></footer>
  </>;
}
export default App;
