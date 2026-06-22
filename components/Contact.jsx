const cards = [
  {
    label: 'Phone',
    href: 'tel:6303591279',
    text: '(630) 359-1279',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    label: 'Location',
    text: '25 S Washington St, Suite LL300\nNaperville, IL 60540',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/naperville_beauty',
    text: '@naperville_beauty',
    external: true,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeWidth="1.5" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
]

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="inner section-center">
        <p className="section-label">Find Us</p>
        <h2 className="section-title">Contact &amp; Location</h2>

        <div className="contact-grid">
          {cards.map(({ label, href, text, external, icon }) => (
            <div className="contact-card" key={label}>
              <div className="contact-card-icon">{icon}</div>
              <h4>{label}</h4>
              {href ? (
                <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  {text}
                </a>
              ) : (
                <p style={{ whiteSpace: 'pre-line' }}>{text}</p>
              )}
            </div>
          ))}
        </div>

        <p className="contact-note">
          Located in the <strong>lower level</strong> (Suite LL300) of 25 S Washington St — downtown Naperville.
        </p>
      </div>
    </section>
  )
}
