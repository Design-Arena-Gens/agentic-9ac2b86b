function IconBubble({ children }: { children: React.ReactNode }) {
  return <div className="icon" aria-hidden>{children}</div>;
}

export default function Features() {
  return (
    <section className="section">
      <div className="container">
        <header style={{ marginBottom: 20 }}>
          <h2 style={{ fontSize: '28px', margin: 0 }}>Everything You Need to Scale Your Customer Experience</h2>
        </header>
        <div className="features-grid">
          <article className="feature">
            <IconBubble>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 7h16M4 12h16M4 17h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            </IconBubble>
            <h3>Track Every Customer Interaction</h3>
            <p>Get a unified view of conversations, notes, and history ? all in one place. No more switching tools or losing context.</p>
          </article>
          <article className="feature">
            <IconBubble>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h6l2-3 2 6 2-3h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </IconBubble>
            <h3>Workflow Automation That Saves Hours</h3>
            <p>Create custom workflows to automate repetitive tasks like follow-ups, reminders, and lead assignment.</p>
          </article>
          <article className="feature">
            <IconBubble>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 17v-6a4 4 0 1 1 8 0v6M5 17h14M12 6v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </IconBubble>
            <h3>Real-Time Team Collaboration</h3>
            <p>See updates instantly, assign owners, and keep everyone aligned with activity feeds and alerts.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
