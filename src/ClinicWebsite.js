import { useEffect, useState } from 'react';

export const CLINIC = {
  name: 'New Dental Care',
  location: 'Dharwad, Karnataka, India',
  phoneDisplay: '+91 89702 44818',
  phoneLink: '+918970244818',
  whatsappNumber: '918970244818',
  mapLink: 'https://share.google/pGyw6XwU2RHnoF5wb',
  instagram: 'https://instagram.com/',
  timings: 'Mon–Sat: 10:30 AM–1:30 PM & 6:30 PM–8:30 PM',
};

const Icon = ({ name, size = 20 }) => {
  const paths = {
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.63a2 2 0 0 1-.45 2.11L8 9.75a16 16 0 0 0 6 6l1.29-1.29a2 2 0 0 1 2.11-.45c.85.3 1.73.51 2.63.63A2 2 0 0 1 22 16.92z"/>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    whatsapp: <path d="M20.5 3.5A11 11 0 0 0 3.1 16.7L1.5 22l5.5-1.5A11 11 0 0 0 20.5 3.5ZM12 20a8 8 0 0 1-4.1-1.1l-.3-.2-3.2.8.9-3.1-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-2-1.7 7.4 7.4 0 0 1-1.4-2c-.1-.2 0-.4.1-.5l.4-.5.2-.4c.1-.1 0-.3 0-.4l-.7-1.7c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.3a9 9 0 0 0 3.5 3.1c1.9.8 1.9.5 2.2.5.4 0 1.2-.5 1.4-1 .2-.5.2-.9.1-1Z"/>,
    quote: <path d="M3 21c3 0 5-1 6-3 1-2 1-5 1-8H4V5h8v5c0 5-2 9-6 11H3Zm12 0c3 0 5-1 6-3 1-2 1-5 1-8h-6V5h8v5c0 5-2 9-6 11h-3Z"/>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none"/></>,
    tooth: <><path d="M12 2.5c-2.2 0-3.8.7-5.2 1.7C5.2 5.3 4.4 7 4.8 9c.4 2.2 1.5 3.5 2.1 5.5.8 2.5.8 5.8 2.6 7 .8.5 1.5-.2 1.5-1.5v-2.5c0-1.7.5-3 2-3s2 1.3 2 3V20c0 1.3.7 2 1.5 1.5 1.8-1.2 1.8-4.5 2.6-7 .6-2 1.7-3.3 2.1-5.5.4-2-.4-3.7-2-4.8C17.8 3.2 16.2 2.5 14 2.5c-.7 0-1.3.2-2 .6-.7-.4-1.3-.6-2-.6Z"/><path d="M8.8 5.7c1.2-.6 2.1-.2 3.2.4M15.2 5.7c1.2-.6 2.1-.2 3.2.4"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
};

const services = [
  ['Teeth Cleaning & Bleaching', 'Professional cleaning and gentle whitening options to help refresh your smile.', 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=700&q=82'],
  ['Dental Aesthetics & Smile Designing', 'Personalized cosmetic care focused on balance, function and natural-looking results.', 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=700&q=82'],
  ['Orthodontic Treatment (Braces)', 'Options for aligning teeth and improving your bite at the right stage of care.', 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=700&q=82'],
  ['Crowns & Bridges', 'Restorative solutions designed to replace or strengthen damaged teeth.', 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=700&q=82'],
  ['Root Canal Treatment (RCT)', 'Care focused on treating infection and helping retain natural teeth where possible.', 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=700&q=82'],
  ['Surgical Tooth Extraction', 'Thoughtful assessment and extraction care for teeth that cannot be preserved.', 'https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?auto=format&fit=crop&w=700&q=82'],
  ['Pediatric Dentistry', 'Gentle dental care and preventive guidance for infants, children and teenagers.', 'https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?auto=format&fit=crop&w=700&q=82'],
  ['Dentures & Prosthetic Dentistry', 'Removable and restorative options planned around comfort and everyday function.', 'https://images.unsplash.com/photo-1606811971979-2ff08df4a8a4?auto=format&fit=crop&w=700&q=82'],
  ['Dental Implants', 'A modern tooth replacement option planned around your oral health and needs.', 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=700&q=82'],
  ['Dental Fillings & Restorations', 'Treatment for cavities and damaged teeth using an approach suited to each case.', 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=700&q=82'],
];

const faqs = [
  ['How often should I visit the dentist?', 'Routine check-ups help monitor oral health and prevent small concerns from becoming larger problems. Your dentist can recommend a visit schedule based on your needs.'],
  ['Do you treat children?', 'Yes. We provide patient-friendly pediatric dental care and preventive guidance for children.'],
  ['What should I bring to my first appointment?', 'Please bring any available previous dental records, a list of medicines, and details of concerns you would like to discuss.'],
  ['How can I request an appointment?', 'Use the appointment form or WhatsApp button. Your preferred date and time are requests and will be confirmed by the clinic.'],
];

export default function ClinicWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(services[0][0]);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    document.body.style.overflow = bookingOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [bookingOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const closeOutside = (event) => {
      if (!event.target.closest('.ndc-header')) setMenuOpen(false);
    };
    const closeOnResize = () => {
      if (window.innerWidth > 800) setMenuOpen(false);
    };

    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOutside);
    window.addEventListener('resize', closeOnResize);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOutside);
      window.removeEventListener('resize', closeOnResize);
    };
  }, [menuOpen]);

  const openBooking = (service) => {
    if (service) setSelectedService(service);
    setBookingOpen(true);
  };

  const submitBooking = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const selectedDate = new Date(`${data.get('date')}T12:00:00`);
    if (selectedDate.getDay() === 0) {
      event.currentTarget.elements.date.setCustomValidity('Appointments are available Monday to Saturday only.');
      event.currentTarget.elements.date.reportValidity();
      return;
    }
    const message = `Hello New Dental Care,%0A%0AI would like to request an appointment.%0A%0APatient Name: ${encodeURIComponent(data.get('name'))}%0AMobile Number: ${encodeURIComponent(data.get('phone'))}%0APreferred Date: ${encodeURIComponent(data.get('date'))}%0APreferred Time: ${encodeURIComponent(data.get('time'))}%0ATreatment: ${encodeURIComponent(data.get('service'))}%0AMessage: ${encodeURIComponent(data.get('message') || 'None')}`;
    window.open(`https://wa.me/${CLINIC.whatsappNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const today = new Date();
  const minimumDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  return (
    <div className="ndc-shell" id="top">
      <div className="ndc-topbar">
        <div className="ndc-topbar-inner">
          <span><Icon name="pin" size={14}/> Dharwad, Karnataka</span>
          <div>
            <a href={`tel:${CLINIC.phoneLink}`} aria-label="Call New Dental Care"><Icon name="phone" size={14}/> Call</a>
            <a href={CLINIC.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="instagram" size={14}/> Instagram</a>
          </div>
        </div>
      </div>

      <header className="ndc-header">
        <a className="ndc-brand" href="#top" onClick={(event) => { event.preventDefault(); setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }} aria-label="New Dental Care home">
          <span className="ndc-brand-mark"><img src={`${process.env.PUBLIC_URL}/clinic-logo.svg`} alt=""/></span>
          <span><strong>NEW</strong>DENTAL CARE</span>
        </a>
        <nav className={menuOpen ? 'ndc-nav open' : 'ndc-nav'}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#why-us" onClick={() => setMenuOpen(false)}>Why us</a>
          <a href="#testimonials" onClick={() => setMenuOpen(false)}>Reviews</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <button className="ndc-header-button" onClick={() => openBooking()}><Icon name="calendar" size={17}/> Book appointment</button>
        <button className="ndc-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"><Icon name={menuOpen ? 'close' : 'menu'}/></button>
      </header>

      <main>
        <section className="ndc-hero" id="top">
          <div className="ndc-hero-copy">
            <div className="ndc-kicker"><span/> Welcoming patients in Dharwad</div>
            <h1>Your Smile,<br/><em>Our Priority.</em></h1>
            <p>Complete Dental Care for You and Your Family.</p>
            <div className="ndc-hero-actions">
              <button className="ndc-button primary" onClick={() => openBooking()}><Icon name="calendar"/> Book an appointment</button>
              <a className="ndc-button call" href={`tel:${CLINIC.phoneLink}`}><Icon name="phone"/> Call now</a>
              <a className="ndc-button whatsapp" href={`https://wa.me/${CLINIC.whatsappNumber}`} target="_blank" rel="noreferrer"><Icon name="whatsapp"/> WhatsApp</a>
            </div>
          </div>
          <div className="ndc-hero-visual">
            <div className="ndc-image-frame">
              <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1100&q=88" alt="Modern dental clinic care"/>
            </div>
            <div className="ndc-location-card"><span><Icon name="pin"/></span><div><small>Visit us</small><strong>Dharwad, Karnataka</strong></div></div>
            <div className="ndc-care-card"><Icon name="check"/><span><strong>Patient-first care</strong><small>Comfortable & personalized</small></span></div>
          </div>
        </section>

        <section className="ndc-about" id="about">
          <div className="ndc-about-image"><img src="https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?auto=format&fit=crop&w=1000&q=85" alt="Dentist providing patient care"/></div>
          <div className="ndc-about-copy">
            <div className="ndc-kicker"><span/> About our clinic</div>
            <h2>Thoughtful dentistry,<br/><em>for every smile.</em></h2>
            <p>New Dental Care is dedicated to providing quality, comfortable and affordable dental care for patients of all ages. Our focus is on maintaining healthy smiles through modern dental treatments, personalized attention and patient-friendly care.</p>
            <div className="ndc-location-line"><Icon name="pin"/> Dharwad, Karnataka, India</div>
            <button className="ndc-button primary" onClick={() => openBooking()}>Plan my visit <Icon name="arrow"/></button>
          </div>
        </section>

        <section className="ndc-services" id="services">
          <div className="ndc-section-heading">
            <div><div className="ndc-kicker"><span/> Our treatments</div><h2>Complete care for<br/><em>your smile.</em></h2></div>
            <p>Explore a range of dental services for preventive care, everyday concerns and smile restoration.</p>
          </div>
          <div className="ndc-service-grid">
            {services.map(([title, text, image], index) => (
              <article className="ndc-service-card" key={title}>
                <div className="ndc-service-image"><img src={image} alt={title} loading="lazy"/><span>{String(index + 1).padStart(2, '0')}</span></div>
                <div className="ndc-service-copy"><h3>{title}</h3><p>{text}</p><button onClick={() => openBooking(title)}>Learn more <Icon name="arrow" size={16}/></button></div>
              </article>
            ))}
          </div>
        </section>

        <section className="ndc-why" id="why-us">
          <div className="ndc-why-copy">
            <div className="ndc-kicker light"><span/> Why choose us</div>
            <h2>Care that puts<br/><em>people first.</em></h2>
            <p>We aim to make dental visits clear, comfortable and easy to understand.</p>
            <ul>
              {['Comprehensive dental treatments', 'Patient-friendly approach', 'Care for children and adults', 'Focus on hygiene and comfort', 'Personalized treatment planning'].map(item => <li key={item}><span><Icon name="check" size={15}/></span>{item}</li>)}
            </ul>
          </div>
          <div className="ndc-why-image"><img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=85" alt="Comfortable dental treatment" loading="lazy"/><div><strong>New Dental Care</strong><span>Dharwad, Karnataka</span></div></div>
        </section>

        <section className="ndc-testimonials" id="testimonials">
          <div className="ndc-section-heading"><div><div className="ndc-kicker"><span/> Patient stories</div><h2>Kind words,<br/><em>shared here.</em></h2></div></div>
          <div className="ndc-testimonial-grid">
            {[1, 2, 3].map((item) => <article key={item}><Icon name="quote" size={28}/><p>[Sample testimonial placeholder — replace with a genuine patient review]</p><div><span>Patient {item}</span><small>Verified review to be added</small></div></article>)}
          </div>
        </section>

        <section className="ndc-faq" id="faq">
          <div className="ndc-faq-heading"><div className="ndc-kicker"><span/> Common questions</div><h2>Frequently asked<br/><em>questions.</em></h2></div>
          <div className="ndc-faq-list">
            {faqs.map(([question, answer], index) => <article className={openFaq === index ? 'open' : ''} key={question}><button onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{question}</span><b>{openFaq === index ? '−' : '+'}</b></button>{openFaq === index && <p>{answer}</p>}</article>)}
          </div>
        </section>

        <section className="ndc-contact" id="contact">
          <div className="ndc-contact-details">
            <div className="ndc-kicker light"><span/> Contact us</div>
            <h2>Let’s take care of<br/><em>your smile.</em></h2>
            <div className="ndc-contact-list">
              <a href={`tel:${CLINIC.phoneLink}`}><span><Icon name="phone"/></span><div><small>Phone</small><strong>{CLINIC.phoneDisplay}</strong></div></a>
              <a href={`https://wa.me/${CLINIC.whatsappNumber}`} target="_blank" rel="noreferrer"><span><Icon name="whatsapp"/></span><div><small>WhatsApp</small><strong>Send a message</strong></div></a>
              <div><span><Icon name="pin"/></span><div><small>Location</small><strong>Dharwad, Karnataka, India</strong></div></div>
              <div><span><Icon name="clock"/></span><div><small>Timings</small><strong>{CLINIC.timings}</strong></div></div>
            </div>
            <button className="ndc-button white" onClick={() => openBooking()}><Icon name="calendar"/> Request appointment</button>
          </div>
          <div className="ndc-map"><a className="ndc-map-link" href={CLINIC.mapLink} target="_blank" rel="noreferrer" aria-label="Open New Dental Care location in Google Maps"><span><Icon name="pin" size={30}/></span><strong>Open location in Google Maps</strong><small>Get directions to New Dental Care</small></a></div>
        </section>
      </main>

      <footer className="ndc-footer">
        <div className="ndc-footer-main">
          <div><a className="ndc-brand footer-brand" href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><span className="ndc-brand-mark"><img src={`${process.env.PUBLIC_URL}/clinic-logo.svg`} alt=""/></span><span><strong>NEW</strong>DENTAL CARE</span></a><p>Quality dental care with a personal, patient-first approach in Dharwad.</p></div>
          <div><h3>Explore</h3><a href="#about">About us</a><a href="#services">Services</a><a href="#why-us">Why choose us</a><a href="#faq">FAQs</a></div>
          <div><h3>Popular treatments</h3>{services.slice(0, 5).map(([title]) => <button key={title} onClick={() => openBooking(title)}>{title}</button>)}</div>
          <div><h3>Get in touch</h3><p>Dharwad, Karnataka, India</p><a href={`tel:${CLINIC.phoneLink}`}>{CLINIC.phoneDisplay}</a><a href={CLINIC.instagram} target="_blank" rel="noreferrer">Instagram</a></div>
        </div>
        <div className="ndc-footer-bottom"><span>© 2026 New Dental Care. All rights reserved.</span><a href="#top">Back to top ↑</a></div>
      </footer>

      <a className="ndc-floating-whatsapp" href={`https://wa.me/${CLINIC.whatsappNumber}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><Icon name="whatsapp" size={25}/><span>WhatsApp</span></a>

      {bookingOpen && <div className="ndc-modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setBookingOpen(false)}>
        <div className="ndc-modal" role="dialog" aria-modal="true" aria-labelledby="appointment-title">
          <button className="ndc-modal-close" onClick={() => setBookingOpen(false)} aria-label="Close"><Icon name="close"/></button>
          <div className="ndc-kicker"><span/> Appointment request</div>
          <h2 id="appointment-title">Let’s find a time.</h2>
          <p>Submit your details to open WhatsApp and send the request to the clinic.</p>
          <form onSubmit={submitBooking}>
            <div className="ndc-form-grid"><label>Patient name<input required name="name" placeholder="Your full name"/></label><label>Mobile number<input required name="phone" type="tel" placeholder="Your mobile number"/></label></div>
            <div className="ndc-form-grid"><label>Preferred date<input required name="date" type="date" min={minimumDate} onChange={(event) => { event.currentTarget.setCustomValidity(''); const day = new Date(`${event.currentTarget.value}T12:00:00`).getDay(); if (day === 0) event.currentTarget.setCustomValidity('Appointments are available Monday to Saturday only.'); }}/></label><label>Preferred time<select required name="time"><option value="">Select an available slot</option><option value="10:30 AM - 1:30 PM">Morning · 10:30 AM - 1:30 PM</option><option value="6:30 PM - 8:30 PM">Evening · 6:30 PM - 8:30 PM</option></select></label></div>
            <label>Required treatment<select name="service" value={selectedService} onChange={(event) => setSelectedService(event.target.value)}>{services.map(([title]) => <option key={title}>{title}</option>)}</select></label>
            <label>Additional message<textarea name="message" rows="3" placeholder="Tell us how we can help"/></label>
            <button className="ndc-button primary ndc-submit" type="submit"><Icon name="whatsapp"/> Send via WhatsApp</button>
          </form>
        </div>
      </div>}
    </div>
  );
}
