import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight, Compass, MapPin, CalendarDays, Heart, UsersRound, Sparkles, Check, MoveUpRight, Quote } from 'lucide-react'
import { destinations, packages, services, testimonials } from '../data/site.js'
import { DestinationCard, PackageCard, ServiceCard, SectionHeading, WhatsAppLink, FinalCTA } from '../components/UI.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'

const heroSlides = [
  { src: '/images/hero-coast.webp', alt: 'A lush island curving around a turquoise lagoon', label: 'THE GREAT ESCAPE' },
  { src: '/images/maldives.webp', alt: 'Overwater villas above a clear tropical sea', label: 'ISLAND DAYS' },
  { src: '/images/kerala.webp', alt: 'A quiet palm-lined waterway in Kerala', label: 'SLOWER MOMENTS' },
]

function TripFinder() {
  const [destination, setDestination] = useState('')
  const [style, setStyle] = useState('')
  const navigate = useNavigate()
  return <form className="trip-finder" onSubmit={event => { event.preventDefault(); navigate(`/packages?${new URLSearchParams({ destination, category: style })}`) }}><div className="finder-intro"><Compass size={31} strokeWidth={1.2} /><span>A little inspiration?<strong>Find your kind of escape.</strong></span></div><label className="finder-field"><MapPin size={19} /><span>WHERE TO?<select aria-label="Choose a destination" value={destination} onChange={event => setDestination(event.target.value)}><option value="">Somewhere wonderful</option>{destinations.map(item => <option key={item.id}>{item.name}</option>)}</select></span></label><label className="finder-field"><CalendarDays size={19} /><span>YOUR TRAVEL STYLE<select aria-label="Choose a travel style" value={style} onChange={event => setStyle(event.target.value)}><option value="">A little bit of everything</option>{['Domestic', 'International', 'Family', 'Honeymoon'].map(item => <option key={item}>{item}</option>)}</select></span></label><button className="button button-primary" type="submit">Find my escape<ArrowUpRight size={20} /></button></form>
}

function HeroScrollShowcase({ activeHeroImage, heroRef }) {
  return <section className="hero" ref={heroRef} aria-label="Travel inspiration">
    <div className="hero-stage">
      {heroSlides.map((slide, index) => <img key={slide.src} className={`hero-image${index === activeHeroImage ? ' is-active' : ''}`} src={slide.src} alt={slide.alt} aria-hidden={index !== activeHeroImage} fetchPriority={index === 0 ? 'high' : 'auto'} />)}
      <div className="hero-shade" />
      <div className="hero-content"><div className="hero-eyebrow"><span /> A WORLD OF POSSIBILITIES</div><h1>Less ordinary.<br />More <em>elsewhere.</em></h1><p>Go where you feel a little more alive.<br />Thoughtful journeys. Beautiful places. Your kind of travel.</p><div className="button-row"><Link to="/packages" className="button button-cream">Explore packages<ArrowUpRight size={18} /></Link><WhatsAppLink className="hero-whatsapp">Let’s talk travel</WhatsAppLink></div><div className="hero-footnote"><span className="tiny-compass">✳</span><span>Made for the curious.<br /><strong>Planned around you.</strong></span></div></div>
      <div className="hero-side-note"><span>LESS RUSH. MORE WONDER.</span><div /><span>{String(activeHeroImage + 1).padStart(2, '0')} / 03 | {heroSlides[activeHeroImage].label}</span></div>
      <div className="hero-postcard"><span className="postcard-icon"><MoveUpRight size={21} /></span><div><small>YOUR NEXT CHAPTER</small><span>Somewhere by the sea.</span></div></div>
      <a className="hero-scroll" href="#discover" aria-label="Scroll to popular destinations"><ArrowDown size={18} /></a>
    </div>
    <div className="hero-scroll-track" aria-hidden="true">{heroSlides.map(slide => <div className="hero-scroll-marker" key={slide.src} />)}</div>
  </section>
}

export default function Home() {
  const [category, setCategory] = useState('All trips')
  const [activeHeroImage, setActiveHeroImage] = useState(0)
  const heroRef = useRef(null)
  const visiblePackages = packages.filter(item => category === 'All trips' || item.tags.includes(category)).slice(0, 3)

  useEffect(() => {
    const hero = heroRef.current
    const stage = hero?.querySelector('.hero-stage')
    const marker = hero?.querySelector('.hero-scroll-marker')
    if (!hero || !stage || !marker || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const updateHeroImage = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const stickyTop = Number.parseFloat(getComputedStyle(stage).top) || 0
        const heroStart = hero.getBoundingClientRect().top + window.scrollY - stickyTop
        const progress = Math.max(0, window.scrollY - heroStart)
        const nextImage = Math.min(heroSlides.length - 1, Math.floor(progress / marker.offsetHeight))
        setActiveHeroImage(current => current === nextImage ? current : nextImage)
      })
    }

    updateHeroImage()
    window.addEventListener('scroll', updateHeroImage, { passive: true })
    window.addEventListener('resize', updateHeroImage)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateHeroImage)
      window.removeEventListener('resize', updateHeroImage)
    }
  }, [])
  return <>
    <HeroScrollShowcase activeHeroImage={activeHeroImage} heroRef={heroRef} />
    <div className="container finder-container"><TripFinder /></div>
    <div className="travel-values container"><span><Compass size={17} />Thoughtfully planned</span><span><Heart size={17} />Personal to you</span><span><UsersRound size={17} />A human touch</span><span><Sparkles size={17} />Room for the unexpected</span></div>

    <section id="discover" className="container section-space destinations-section"><SectionHeading eyebrow="FOLLOW YOUR CURIOSITY" title={<>Some places just <em>call you.</em></>} description="A change of scenery. A fresh perspective. Where will you find yours?" to="/destinations" link="All destinations" /><div className="destinations-grid">{destinations.slice(0, 4).map((destination, index) => <DestinationCard key={destination.id} destination={destination} index={index} />)}</div><p className="section-caption"><span>Mountains or ocean? City lights or starry nights?</span><Link to="/contact">We’ll help you find your somewhere.<ArrowRight size={15} /></Link></p></section>

    <section className="packages-section section-space"><div className="container"><SectionHeading eyebrow="GOOD DAYS AHEAD" title={<>Not just a trip.<br />A story <em>worth telling.</em></>} description="A few ideas to get you dreaming. Every journey can be made your own." to="/packages" link="View all packages" /><div className="filter-row" aria-label="Package categories">{['All trips', 'Domestic', 'International', 'Family', 'Honeymoon'].map(item => <button key={item} className={`filter-pill ${category === item ? 'active' : ''}`} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="packages-grid" aria-live="polite">{visiblePackages.map(item => <PackageCard key={item.id} item={item} />)}</div><p className="sample-caption">A little inspiration: these are sample itineraries. The details come together with your enquiry.</p></div></section>

    <section className="container section-space services-section"><SectionHeading eyebrow="THE JOURNEY, TAKEN CARE OF" title={<>You dream it.<br />We help <em>make it happen.</em></>} description="From the first idea to the finer details, find the support you need." to="/services" link="Explore our services" /><div className="services-grid">{services.map((service, index) => <ServiceCard key={service.id} service={service} index={index} />)}</div></section>

    <section className="philosophy-section"><div className="container philosophy-layout"><div className="philosophy-art"><img className="philosophy-main" src="/images/kerala.webp" alt="A tranquil palm-lined waterway, an invitation to slow down" loading="lazy" /><img className="philosophy-inset" src="/images/bali.webp" alt="Green terraced fields on a tropical hillside" loading="lazy" /><div className="travel-stamp"><Compass size={32} strokeWidth={1} /><span>GO SLOW.<br />FEEL MORE.</span></div><span className="photo-caption">A different pace. A better perspective.</span></div><div className="philosophy-copy"><span className="eyebrow"><i />A LITTLE MORE PERSONAL</span><h2>Great journeys<br />begin with <em>you.</em></h2><p>Not a checklist. Not someone else’s holiday. A journey shaped by the things that make you curious, and the moments that make you happy.</p><div className="reason"><span>01</span><div><h3>Plans with your name on them</h3><p>Your interests, your pace, your kind of adventure.</p></div></div><div className="reason"><span>02</span><div><h3>Real conversations, helpful support</h3><p>A friendly place to ask, explore and work out the details.</p></div></div><div className="reason"><span>03</span><div><h3>A simple way to get started</h3><p>One WhatsApp message can start something wonderful.</p></div></div><Link to="/about" className="text-link">A little about us<ArrowUpRight size={18} /></Link></div></div></section>

    <section className="container section-space moments-section"><SectionHeading eyebrow="COLLECT MOMENTS, NOT THINGS" title={<>Wish you were <em>here.</em></>} to="/gallery" link="A little wanderlust" /><div className="moments-grid">{[['/images/thailand.webp', 'Limestone cliffs rising from a turquoise bay', 'Take the long way.'], ['/images/hotel.webp', 'A tropical resort pool beside palm trees', 'Stay for the feeling.'], ['/images/friends.webp', 'Travellers sharing a moment outdoors', 'Make it a memory.']].map(([src, alt, text]) => <Link to="/gallery" key={src}><img src={src} alt={alt} loading="lazy" /><span>{text}<ArrowUpRight size={21} /></span></Link>)}</div></section>

    <section className="testimonials-section"><div className="container testimonial-layout"><div><span className="eyebrow"><i />THE STORIES WE TRAVEL FOR</span><h2>Good places.<br /><em>Better memories.</em></h2><p className="sample-label">Sample testimonial · for illustration</p><Link to="/testimonials" className="text-link">More travel stories<ArrowUpRight size={18} /></Link></div><div className="featured-quote"><Quote size={44} strokeWidth={1} /><blockquote>{testimonials[0].quote}</blockquote><div className="quote-person"><span>{testimonials[0].initials}</span><div><strong>{testimonials[0].name}</strong><small>{testimonials[0].trip} · Sample story</small></div></div></div></div></section>

    <section className="container section-space home-enquiry"><div className="home-enquiry-copy"><span className="eyebrow"><i />IT STARTS WITH A HELLO</span><h2>A little daydream.<br />A <em>real conversation.</em></h2><p>Tell us what you have in mind. A destination, a date, or just a feeling. We’ll take it from there.</p><ul className="check-list"><li><Check size={17} />Tell us your travel wish list</li><li><Check size={17} />Share the details on WhatsApp</li><li><Check size={17} />Explore the possibilities together</li></ul><div className="enquiry-note"><Compass size={29} strokeWidth={1.1} /><p>Not sure where to go?<br /><strong>That’s a perfectly good place to start.</strong></p></div></div><div className="form-panel"><h3>Let’s make some plans.</h3><EnquiryForm initialService="Custom trips" /></div></section>
    <FinalCTA />
  </>
}
