import Hero from './components/Hero';
import Features from './components/Features';

export default function Page() {
  return (
    <main>
      <Hero />
      <Features />
      <section id="get-started" className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: 8 }}>Get started free</h2>
          <p style={{ color: '#5b6478', marginBottom: 16 }}>No credit card required. Upgrade anytime.</p>
          <a className="btn primary" href="#">Create your workspace</a>
        </div>
      </section>
      <section id="demo" className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p style={{ color: '#5b6478' }}>Watch a quick tour of how teams use our CRM to close deals faster.</p>
        </div>
      </section>
    </main>
  );
}
