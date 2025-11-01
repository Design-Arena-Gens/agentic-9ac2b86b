export default function Hero() {
  return (
    <section className="section hero">
      <div className="floating-ui" aria-hidden>
        <div className="float small" style={{ top: '8%', left: '4%' }} />
        <div className="float medium" style={{ top: '24%', right: '8%' }} />
        <div className="float large" style={{ bottom: '12%', left: '10%' }} />
      </div>
      <div className="container hero-grid">
        <div>
          <div className="hero-eyebrow">Smarter Customer Relationships</div>
          <h1 className="hero-title">Build Lasting Connections With a CRM That Grows With You</h1>
          <p className="hero-sub">A powerful, intuitive CRM platform that helps fast-growing teams nurture relationships, automate workflows, and close deals faster.</p>
          <div className="button-row">
            <a href="#get-started" className="btn primary">Get Started Free</a>
            <a href="#demo" className="btn secondary">Watch Demo</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="dashboard" role="img" aria-label="CRM dashboard mockup with cards and activity timeline">
            <div className="dashboard-header">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
            </div>
            <div className="card-row">
              <div className="card" style={{ ['--delay' as any]: '0ms' }}>Leads</div>
              <div className="card" style={{ ['--delay' as any]: '120ms' }}>Pipeline</div>
              <div className="card" style={{ ['--delay' as any]: '240ms' }}>Revenue</div>
            </div>
            <div className="timeline">
              <div className="event"><span className="badge">New</span><span>Alex added a note to Acme Co.</span></div>
              <div className="event"><span className="badge">Email</span><span>Follow-up sent to Brooke</span></div>
              <div className="event"><span className="badge">Task</span><span>Call scheduled for 2:30 PM</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
