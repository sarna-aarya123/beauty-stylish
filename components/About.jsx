const stats = [
  { number: '5.0', label: 'Stars on Booksy' },
  { number: '51',  label: 'Reviews'          },
  { number: '18+', label: 'Services offered' },
]

export default function About() {
  return (
    <section className="about" id="about">
      <div className="inner section-center">
        <p className="section-label">Meet Your Artist</p>
        <h2 className="section-title">Donya Askari</h2>

        <div className="about-inner">
          <p>
            Donya is a professional makeup artist and stylist based in downtown Naperville, IL,
            specializing in bridal, glam, and natural makeup. Her approach is rooted in one idea:{' '}
            <strong>not over the top at all</strong> — soft contour, highlight just enough to
            accentuate your features, and natural-looking lashes.
          </p>
          <p>
            Clients describe her as <strong>&ldquo;talented,&rdquo; &ldquo;amazing,&rdquo;</strong>{' '}
            and <strong>&ldquo;knowledgeable and detail oriented.&rdquo;</strong> She works out of
            Suite LL300 at 25 S Washington St in the heart of downtown Naperville, and offers travel
            for brides and bridal parties.
          </p>

          <div className="about-stats">
            {stats.map(({ number, label }) => (
              <div className="stat" key={label}>
                <span className="stat-number">{number}</span>
                <span className="stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
