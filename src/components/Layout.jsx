import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X, Sun, MapPin, Mail, Phone, ArrowUp } from 'lucide-react'
import { business, services } from '../data/site.js'
import { WhatsAppLink } from './UI.jsx'

const links = [['/', 'Home'], ['/about', 'About Us'], ['/destinations', 'Destinations'], ['/packages', 'Tour Packages'], ['/services', 'Our Services'], ['/gallery', 'Gallery'], ['/testimonials', 'Testimonials'], ['/contact', 'Contact Us']]

export function Brand({ footer = false }) {
  return <Link to="/" className={`brand ${footer ? 'brand-footer' : ''}`} aria-label={`${business.name} home`}><Sun className="brand-symbol" size={34} strokeWidth={1.35} /><span>{business.name.toLowerCase()}<b>.</b><small>{business.tagline}</small></span></Link>
}

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const menuButton = useRef(null)
  useEffect(() => {
    document.title = `${location.pathname === '/' ? 'Travel, at your pace' : location.pathname.split('/').filter(Boolean).map(part => part.replaceAll('-', ' ')).join(' · ')} | ${business.name}`
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])
  const closeMenu = () => setMenuOpen(false)
  return <><a className="skip-link" href="#main">Skip to content</a><header className="site-header"><div className="nav-wrap"><Brand /><nav aria-label="Main navigation" id="main-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'} onKeyDown={event => { if (event.key === 'Escape') { closeMenu(); menuButton.current?.focus() } }}>{links.map(([to, text]) => <NavLink to={to} end={to === '/'} key={to} onClick={closeMenu}>{text}</NavLink>)}<WhatsAppLink className="button button-primary mobile-nav-whatsapp" /></nav><div className="nav-actions"><WhatsAppLink className="button button-primary nav-whatsapp" /><button ref={menuButton} className="icon-button menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div></div></header><main id="main" tabIndex={-1}><Outlet /></main><footer className="site-footer"><div className="container footer-grid"><div className="footer-intro"><Brand footer /><p>For the places that stay with you.<br />And the journeys that feel like you.</p><WhatsAppLink className="text-link footer-enquire">Let’s talk travel<ArrowUpRight size={18} /></WhatsAppLink></div><div><h3>A little exploring</h3><div className="footer-links">{links.filter(([to]) => to !== '/').map(([to, text]) => <Link key={to} to={to}>{text}</Link>)}</div></div><div><h3>The details, taken care of</h3><div className="footer-links">{services.map(service => <Link key={service.id} to={`/services/${service.id}`}>{service.name}</Link>)}</div></div><div><h3>Find us here</h3><p className="footer-contact"><MapPin size={17} />{business.address}</p><p className="footer-contact"><Phone size={17} />{business.phone}</p><p className="footer-contact"><Mail size={17} />{business.email}</p>{business.social.length > 0 && <div className="social-links">{business.social.map(item => <a key={item.label} href={item.url} target="_blank" rel="noreferrer">{item.label}<ArrowUpRight size={14} /></a>)}</div>}</div></div><div className="footer-bottom container"><span>© {new Date().getFullYear()} {business.name}. A world of possibilities.</span><span>{business.isPlaceholder ? 'Concept brand · Sample travel content' : business.tagline}</span><button onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })} className="back-top">Back to top<ArrowUp size={15} /></button></div></footer><WhatsAppLink className="floating-whatsapp"><span>Let’s plan a trip</span></WhatsAppLink></>
}
