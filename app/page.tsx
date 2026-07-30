import { SharePanel } from "./SharePanel";

const knownRoutes = [
  "https://rss.sasmex.net/api/v1/alerts/latest/",
  "https://rss.sasmex.net/api/v1/alerts/latest/cap/",
];

const acceptanceRules = [
  "Public URL with no login, private token, or unauthorized access.",
  "Parseable content as RSS, Atom, CAP XML, JSON feed, or a useful equivalent.",
  "Clear relation to SASMEX, CIRES, or Mexican seismic alerts.",
  "Not a duplicate of an already accepted source.",
  "Verifiable evidence: HTTP status, content-type, latest entry, and date/time.",
];

const channels = [
  "Mexican open-source and open-data communities.",
  "Seismology, civil-protection, and civic-tech groups.",
  "People who work with RSS, Atom, CAP XML, FDSN, or public alerts.",
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">$5 USD Reward - SASMEX RSS</p>
            <h1>Find one Mexican RSS feed. Get paid.</h1>
            <p className="lead">
              $5 USD reward for finding a Mexican RSS, Atom, CAP XML feed, or
              equivalent endpoint that can improve and cross-check the public
              SASMEX RSS API.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#entrega">
                Submit a source
              </a>
              <a className="button" href="https://rss.sasmex.net/">
                View current API
              </a>
            </div>
          </div>

          <div className="signal-visual" aria-label="Resumen del reto">
            <div className="pulse-header">
              <span>RSS</span>
              <span>ATOM</span>
              <span>CAP</span>
            </div>
            <div className="wave" />
            <div className="feed-card">
              <span className="feed-dot" />
              <div>
                <strong>$5 USD for one valid source</strong>
                <p>Mexican bank transfer / SPEI or PayPal</p>
              </div>
            </div>
            <div className="feed-card alt">
              <span className="feed-dot" />
              <div>
                <strong>First verifiable source wins</strong>
                <p>Direct URL + technical evidence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="content-band">
        <div className="section-heading">
          <p className="eyebrow">Known routes</p>
          <h2>Do not submit duplicates</h2>
        </div>
        <div className="route-list">
          {knownRoutes.map((route) => (
            <a key={route} href={route} rel="noreferrer" target="_blank">
              {route}
            </a>
          ))}
        </div>
        <p className="note">
          The current CAP feed advertises https://rss.sasmex.net/sasmex.xml as
          its self URL, but that route returns 404. That is a potential bug, not
          a new source.
        </p>
      </section>

      <section className="rules-grid">
        <div>
          <p className="eyebrow">What counts</p>
          <h2>Useful, public, verifiable sources</h2>
        </div>
        <ol>
          {acceptanceRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ol>
      </section>

      <section className="content-band two-col" id="entrega">
        <div>
          <p className="eyebrow">Submission</p>
          <h2>Minimum format</h2>
          <p>
            Paste this with your finding. Do not post bank details, CLABE, phone
            numbers, PayPal email, or personal payment data publicly; payment is
            coordinated privately after the source is accepted.
          </p>
        </div>
        <pre className="submission-template">{`Name or alias:
Private contact:
Direct feed URL:
Source type:
Relation to SASMEX/CIRES/Mexican seismic alerts:
HTTP status:
Content-Type:
Latest visible entry:
Latest entry date/time:
Technical notes:`}</pre>
      </section>

      <section className="community-section">
        <div>
          <p className="eyebrow">Where to share</p>
          <h2>The right people can solve this fast</h2>
        </div>
        <div className="community-list">
          {channels.map((channel) => (
            <p key={channel}>{channel}</p>
          ))}
        </div>
      </section>

      <SharePanel />
    </main>
  );
}
