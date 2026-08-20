const topics = [
  { id: "studien", index: "01", title: "Studien", text: "Grundlagen, Architektur, Normen und technische Untersuchungen." },
  { id: "projekte", index: "02", title: "Projekte", text: "Private Entwicklungs- und Testvorhaben mit klarer Trennung zwischen Versuch und Original." },
  { id: "produkte", index: "03", title: "Produkte", text: "TFSystem-OS, PM, Installer, Node, FW, Agent und erweiterbare Software." },
  { id: "ai", index: "04", title: "AI / KI", text: "Agenten, LLMs, lokale Server, AI-Computer, Automatisierung und Wissenssysteme." },
  { id: "entwicklung", index: "05", title: "Entwicklung", text: "Prototypen, Tests, Baupläne und der Weg vom Versuch zum Originalprodukt." },
  { id: "content", index: "06", title: "Content", text: "Videos, Dokumentation und öffentliche Einblicke in die Entstehung." },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="TFSystem Startseite">
          <span className="brand-mark" aria-hidden="true">TF</span>
          <span className="brand-name"><strong>TF</strong>System</span>
        </a>
        <nav aria-label="Hauptnavigation">
          <a href="#tfsystem">TFSystem</a>
          {topics.map((topic) => <a key={topic.id} href={`#${topic.id}`}>{topic.title}</a>)}
          <a href="#geschaeftlich">Geschäftlich</a>
        </nav>
        <a className="github-button" href="https://github.com/tftests/tftests.github.io" target="_blank" rel="noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main id="top">
        <section className="hero" id="tfsystem">
          <p className="eyebrow">Private Entwicklungs- und Konzeptplattform</p>
          <h1><span>TF</span>System</h1>
          <p className="hero-lead">Eine wachsende Systemfamilie für Betriebssysteme, Software, KI und die technische Zukunft.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#produkte">Systemfamilie ansehen</a>
            <a className="button button-secondary" href="#entwicklung">Entwicklung verfolgen</a>
          </div>
          <p className="status-line"><span className="status-dot" />Arbeitsstand: Neuaufbau und lokale Erprobung</p>
        </section>

        <section className="section-grid" aria-label="TFSystem Bereiche">
          {topics.map((topic) => (
            <article className="topic" id={topic.id} key={topic.id}>
              <span className="topic-index">{topic.index}</span>
              <h2>{topic.title}</h2>
              <p>{topic.text}</p>
              <a href="#entwicklung" aria-label={`${topic.title}, Entwurfsbereich`}>Bereich im Aufbau <span>→</span></a>
            </article>
          ))}
        </section>

        <section className="split-section" id="geschaeftlich">
          <div>
            <p className="eyebrow">Geschäftliche Verbindungen</p>
            <h2>Vom privaten Grundgedanken zu eigenständigen Unternehmen.</h2>
          </div>
          <div className="split-copy">
            <p>TFSystem-Technik GmbH ist der Handwerksbetrieb und Anwender der entstehenden Software. Geschäftliche Auftritte und Angebote werden später über eigene Geschäftsdomainen geführt.</p>
            <a className="text-link" href="#geschaeftlich">Geschäftliche Seiten folgen →</a>
          </div>
        </section>

        <section className="development-note">
          <p className="eyebrow">Entwicklungsnotiz</p>
          <p>Diese Seite ist ein lokaler Teststand. Inhalte, Logos, Claims und rechtliche Angaben sind noch nicht endgültig freigegeben.</p>
        </section>
      </main>

      <footer className="site-footer">
        <span>TFSystem</span>
        <span>Privater Entwurf · lokaler Teststand</span>
      </footer>
    </>
  );
}
