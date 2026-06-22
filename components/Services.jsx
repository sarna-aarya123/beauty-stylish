const services = [
  {
    name: 'Natural Makeup',
    desc: 'Soft, skin-forward makeup with contour and highlight just enough to accentuate your features — never heavy or over the top.',
    price: '$190',
    duration: '40 min',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    name: 'Glam Makeup',
    desc: 'Full glam for events, prom, or any occasion where you want to turn heads. Includes cut crease and specialty looks.',
    price: '$190+',
    duration: '1 hr 10 min',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    name: 'Bridal Makeup',
    desc: 'Natural and glam bridal looks for your most important day. Travel to your venue available for bride and bridal party.',
    price: '$440 – $550+',
    duration: '1 hr 15 min – 1 hr 30 min',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    name: 'Eyelash Extensions',
    desc: 'Full sets and fills for a natural-looking flutter that lasts. Applied with precision for comfort and longevity.',
    price: '$65 – $180+',
    duration: '2 – 2.5 hrs',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    name: 'Hairstyle',
    desc: 'Blowouts, updos, and styled looks to complete your overall look for any occasion.',
    price: '$50 – $200+',
    duration: '40 min – 2.5 hrs',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
  {
    name: 'Eyebrows',
    desc: 'Brow shaping and tinting for a polished, defined look that frames your face beautifully.',
    price: '$60 – $80+',
    duration: '1 hr 30 min – 1 hr 50 min',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="inner section-center">
        <p className="section-label">What We Offer</p>
        <h2 className="section-title">Services</h2>
        <p className="section-sub">Every look is tailored to you. Prices sourced directly from Booksy.</p>

        <div className="services-grid">
          {services.map(({ name, desc, price, duration, icon }) => (
            <div className="service-card" key={name}>
              <div className="service-icon">{icon}</div>
              <p className="service-name">{name}</p>
              <p className="service-desc">{desc}</p>
              <div className="service-meta">
                <span className="service-price">{price}</span>
                <span className="service-duration">{duration}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
