import { useEffect, useState } from 'react';
import './App.css';
import './Premium.css';
import ClinicWebsite from './ClinicWebsite';

const Icon = ({ name, size = 22 }) => {
  const icons = {
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.63a2 2 0 0 1-.45 2.11L8 9.75a16 16 0 0 0 6 6l1.29-1.29a2 2 0 0 1 2.11-.45c.85.3 1.73.51 2.63.63A2 2 0 0 1 22 16.92z"/>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></>,
    sparkle: <><path d="m12 3-1.8 5.2L5 10l5.2 1.8L12 17l1.8-5.2L19 10l-5.2-1.8L12 3z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3z"/>,
  };

  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
};

const services = [
  { number: '01', title: 'General Dentistry', text: 'Preventive care, check-ups, fillings, and everyday solutions for a healthy smile.', icon: 'shield' },
  { number: '02', title: 'Cosmetic Dentistry', text: 'Whitening, veneers, and smile makeovers designed around your natural features.', icon: 'sparkle' },
  { number: '03', title: 'Dental Implants', text: 'Long-lasting, natural-looking tooth replacement from planning to final restoration.', icon: 'check' },
  { number: '04', title: 'Emergency Care', text: 'Prompt relief and expert treatment when urgent dental concerns cannot wait.', icon: 'clock' },
];

const doctors = [
  { name: 'Dr. Sakeena Kittur', role: 'Cosmetic & Restorative Dentist', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=85' },
  { name: 'Dr. Qizra Kittur', role: 'Dental Implant Specialist', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=85' },
];

export function LegacyApp() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState('General Dentistry');

  useEffect(() => {
    document.body.style.overflow = bookingOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [bookingOpen]);

  const openBooking = (service) => {
    if (service) setSelectedService(service);
    setSubmitted(false);
    setBookingOpen(true);
  };

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="New Dental Care home">
          <span className="brand-mark"><span>+</span></span>
          <span><strong>NEW</strong>DENTAL CARE</span>
        </a>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About us</a>
          <a href="#team" onClick={() => setMenuOpen(false)}>Our team</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>

        <button className="header-book" onClick={() => openBooking()}>
          <Icon name="calendar" size={18} /> Book a visit
        </button>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-copy">
            <div className="eyebrow"><span /> Modern dental care</div>
            <h1>Healthy smiles,<br /><em>beautiful</em> you.</h1>
            <p>Personalized dentistry in a calm, caring environment. From routine care to complete smile transformations, we help you feel confident every day.</p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => openBooking()}>
                Schedule appointment <Icon name="arrow" size={18} />
              </button>
              <a className="text-link" href="#services">Explore services <Icon name="arrow" size={16} /></a>
            </div>
            <div className="trust-row">
              <div className="patient-stack">
                <span>MC</span><span>EB</span><span>JL</span>
              </div>
              <div><div className="stars"><Icon name="star" size={14}/><Icon name="star" size={14}/><Icon name="star" size={14}/><Icon name="star" size={14}/><Icon name="star" size={14}/></div><strong>4.9</strong> from 200+ patients</div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-wrap">
              <img src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1000&q=90" alt="Dentist treating a smiling patient" />
            </div>
            <div className="availability-card">
              <span className="status-dot" />
              <div><small>Next available</small><strong>Today, 2:30 PM</strong></div>
            </div>
            <div className="experience-card"><strong>15+</strong><span>Years of<br />experience</span></div>
          </div>
        </section>

        <section className="contact-strip" id="contact">
          <div><span className="strip-icon"><Icon name="phone" /></span><div><small>Call us</small><strong>(555) 234-0182</strong></div></div>
          <div><span className="strip-icon"><Icon name="clock" /></span><div><small>Opening hours</small><strong>Mon–Fri: 8am–6pm</strong></div></div>
          <div><span className="strip-icon"><Icon name="location" /></span><div><small>Find us</small><strong>128 Wellness Avenue</strong></div></div>
        </section>

        <section className="services-section" id="services">
          <div className="section-heading">
            <div><div className="eyebrow"><span /> Our expertise</div><h2>Care for every<br />kind of smile.</h2></div>
            <p>Modern treatments delivered with precision, comfort, and a human touch.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-top"><span>{service.number}</span><Icon name={service.icon} size={28} /></div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <button onClick={() => openBooking(service.title)} aria-label={`Book ${service.title}`}>Learn more <Icon name="arrow" size={16} /></button>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=85" alt="Modern and comfortable dental clinic" />
          </div>
          <div className="about-copy">
            <div className="eyebrow"><span /> Why choose us</div>
            <h2>Dental care that<br />puts you first.</h2>
            <p>We believe exceptional dentistry starts with listening. Your comfort, health goals, and long-term wellbeing guide every recommendation we make.</p>
            <ul>
              <li><span><Icon name="check" size={16} /></span> Experienced, compassionate clinicians</li>
              <li><span><Icon name="check" size={16} /></span> Advanced, minimally invasive technology</li>
              <li><span><Icon name="check" size={16} /></span> Clear pricing and flexible payment plans</li>
            </ul>
            <button className="dark-button" onClick={() => openBooking()}>Meet your new dentist <Icon name="arrow" size={18} /></button>
          </div>
        </section>

        <section className="team-section" id="team">
          <div className="section-heading">
            <div><div className="eyebrow"><span /> Meet the team</div><h2>People who care<br />about your smile.</h2></div>
          </div>
          <div className="doctor-grid">
            {doctors.map((doctor) => (
              <article className="doctor-card" key={doctor.name}>
                <img src={doctor.image} alt={doctor.name} />
                <div><h3>{doctor.name}</h3><p>{doctor.role}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="cta-section">
          <div><div className="eyebrow light"><span /> Start today</div><h2>Ready for a healthier smile?</h2></div>
          <button className="white-button" onClick={() => openBooking()}>Book an appointment <Icon name="arrow" size={18} /></button>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#top"><span className="brand-mark"><span>+</span></span><span><strong>NEW</strong>DENTAL CARE</span></a>
        <p>© 2026 New Dental Care. All rights reserved.</p>
      </footer>

      {bookingOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setBookingOpen(false)}>
          <div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
            <button className="modal-close" onClick={() => setBookingOpen(false)} aria-label="Close"><Icon name="close" /></button>
            {!submitted ? (
              <>
                <div className="eyebrow"><span /> Appointment request</div>
                <h2 id="booking-title">Let’s find a time.</h2>
                <p>Share a few details and our care team will confirm your visit shortly.</p>
                <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
                  <label>Full name<input required name="name" placeholder="Your name" /></label>
                  <label>Phone number<input required name="phone" type="tel" placeholder="(555) 000-0000" /></label>
                  <div className="form-row">
                    <label>Service<select value={selectedService} onChange={(event) => setSelectedService(event.target.value)}>{services.map((service) => <option key={service.title}>{service.title}</option>)}</select></label>
                    <label>Preferred date<input required name="date" type="date" /></label>
                  </div>
                  <button className="primary-button modal-submit" type="submit">Request appointment <Icon name="arrow" size={18} /></button>
                </form>
              </>
            ) : (
              <div className="success-state"><span><Icon name="check" size={32} /></span><h2>Request received!</h2><p>Thank you. Our team will call you shortly to confirm your appointment.</p><button className="primary-button" onClick={() => setBookingOpen(false)}>Done</button></div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  return <ClinicWebsite />;
}

export default App;
