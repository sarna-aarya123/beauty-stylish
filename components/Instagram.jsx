export default function Instagram() {
  return (
    <section className="instagram" id="instagram">
      <div className="inner section-center">
        <p className="section-label">The Work</p>
        <h2 className="section-title">Follow Along</h2>
        <p className="section-sub">
          See the latest looks, bridal transformations, and lash work on Instagram.
        </p>

        <div className="insta-card">
          <div className="insta-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeWidth="1.5" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <p className="insta-handle">@naperville_beauty</p>
          <p>Bridal looks, glam transformations, lash work, and more — updated regularly.</p>
          <a
            href="https://www.instagram.com/naperville_beauty"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-insta"
          >
            View on Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
