import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import EnquiryForm from '../components/EnquiryForm.jsx';
import { PageHeading } from '../components/UI.jsx';
import { business } from '../data/site.js';
import { buildWhatsAppUrl } from '../lib/enquiry.js';

const faqs = [
  { question: 'Does sending an enquiry confirm my booking?', answer: 'Sending a message starts the conversation. Your trip is only confirmed after you have reviewed and agreed to the arrangements, terms and next steps with the team.' },
  { question: 'Can I make the trip my own?', answer: 'Yes. Share your preferred dates, destinations, pace and interests. The sample trips are starting points, and you can discuss changes to create a journey that suits you.' },
  { question: 'When will I know the price and final details?', answer: 'Prices, availability, inclusions and travel conditions are shared during your enquiry. Review the final quote and itinerary with the team before confirming any arrangements.' },
];

function safeSocialLinks(links = []) {
  return links.filter((link) => {
    try {
      const url = new URL(link.url);
      return ['https:', 'http:'].includes(url.protocol) && Boolean(link.label);
    } catch {
      return false;
    }
  });
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const phone = String(business.phone ?? '').trim();
  const email = String(business.email ?? '').trim();
  const phoneHref = /^\+?[\d\s().-]{7,}$/.test(phone) && phone.replace(/\D/g, '').length >= 7 ? `tel:${phone.replace(/[^+\d]/g, '')}` : undefined;
  const emailHref = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? `mailto:${email}` : undefined;
  const socials = safeSocialLinks(business.social);
  const contacts = [
    { label: 'Give us a call', value: phone || '[Phone Number]', href: phoneHref, Icon: Phone },
    { label: 'Drop us a line', value: email || '[Email Address]', href: emailHref, Icon: Mail },
    { label: 'Find us here', value: business.address || '[Business Address]', Icon: MapPin },
    { label: 'A good time to reach us', value: business.hours || '[Business Hours]', Icon: Clock3 },
  ];

  return (
    <>
      <PageHeading eyebrow="LET’S MAKE PLANS" title={<>Your next chapter<br /><em>starts here.</em></>} description="A big adventure or a little escape. Tell us what you have in mind, and let’s take the first step together." />
      <section className="container section-space contact-layout" aria-label="Contact and travel enquiry">
        <aside className="contact-aside">
          <span className="eyebrow">WE’RE ALL EARS</span>
          <h2>A good journey starts<br />with a conversation.</h2>
          <p>No need to have every detail figured out. A destination, a date or a daydream is a lovely place to start.</p>
          <div className="contact-details">
            {contacts.map(({ label, value, href, Icon }) => (
              <div className="contact-detail" key={label}>
                <span className="contact-icon"><Icon size={20} aria-hidden="true" /></span>
                <div><span className="contact-label">{label}</span>{href ? <a href={href}>{value}</a> : <p>{value}</p>}</div>
              </div>
            ))}
          </div>
          <a className="button button-outline" href={buildWhatsAppUrl(business.whatsapp, 'Hello, I would like some help planning my next trip.')} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp <ArrowUpRight size={18} aria-hidden="true" /></a>
          {socials.length > 0 && <div className="contact-socials" aria-label="Follow our travels">{socials.map(({ label, url }) => <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={14} aria-hidden="true" /></a>)}</div>}
          {business.isPlaceholder && <p className="contact-note">Company contact details are editable placeholders while this website is being prepared.</p>}
        </aside>
        <div className="contact-form-panel">
          <span className="eyebrow">YOUR JOURNEY, YOUR WAY</span>
          <h2>What are you dreaming of?</h2>
          <p>Share a few details. We’ll take the conversation to WhatsApp.</p>
          <EnquiryForm initialService={searchParams.get('service') || 'Tour packages'} initialDestination={searchParams.get('destination') || ''} initialPackage={searchParams.get('package') || ''} />
        </div>
      </section>
      <section className="container section-space contact-faq" aria-labelledby="faq-heading">
        <div><span className="eyebrow">A FEW GOOD QUESTIONS</span><h2 id="faq-heading">Before we set off.</h2></div>
        <div className="faq-list">
          {faqs.map(({ question, answer }) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}
        </div>
      </section>
    </>
  );
}
