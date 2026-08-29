function AboutPage() {
  return (
    <div className="page-wrap">
      <section className="page-header">
        <div>
          <span className="eyebrow">PATNA METRO</span>
          <h2>About</h2>
        </div>
      </section>

      <div className="card-surface about-card">
        <p>
          Patna Metro connects users with real metro route planning, station lookup, and fare information built around the
          Patna network and the existing Java route engine.
        </p>
        <p>
          Developed by Pragya Himanshu, B.Tech CSE. This product has been designed to showcase a premium public transport
          experience for Patna, while keeping the route logic rooted in the Java backend and the station data mapped to the
          real Patna metro network.
        </p>
        <p>
          If a live Google Maps integration is available, it can be connected to provide a more realistic city-level map view
          and better navigation context around the metro corridor.
        </p>
      </div>
    </div>
  )
}

export default AboutPage
