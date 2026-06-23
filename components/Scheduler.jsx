const BOOKSY_URL = 'https://booksy.com/en-us/718895_naperville-stylish_makeup_19311_naperville'

export default function Scheduler() {
  return (
    <section className="scheduler" id="scheduler">
      <div className="inner section-center">
        <p className="section-label">Book Online</p>
        <h2 className="section-title">Ready to Glow?</h2>
        <p className="section-sub">
          Book your appointment with Donya in minutes — 5.0 stars, 51 reviews.
        </p>
        <a
          href={BOOKSY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          Book Now on Booksy
        </a>
      </div>
    </section>
  )
}
