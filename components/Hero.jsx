export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
      </div>

      <div className="hero-content">
        <span className="hero-eyebrow">Natural Makeup Studio · Naperville, IL</span>
        <h1 className="hero-title">
          <em>Natural Beauty.</em>
          <br />
          <span>Effortless Glow.</span>
        </h1>
        <p className="hero-sub">
          Soft contour and highlight — just enough to accentuate your features,
          with natural-looking lashes. Not over the top at all.
        </p>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
        Scroll
      </div>
    </section>
  )
}
