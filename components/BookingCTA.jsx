const BOOKSY_URL = 'https://booksy.com/en-us/718895_naperville-stylish_makeup_19311_naperville'

export default function BookingCTA() {
  return (
    <section className="booking-cta" id="booking">
      <div className="inner">
        <p className="section-label">Ready?</p>
        <h2 className="section-title">Book with Donya</h2>
        <p className="section-sub">Schedule online through Booksy — 5.0 stars, 51 reviews, and counting.</p>
        <a href={BOOKSY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-white">
          Book on Booksy →
        </a>
      </div>
    </section>
  )
}
