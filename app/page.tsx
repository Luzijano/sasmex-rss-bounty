import { SharePanel } from "./SharePanel";

const knownRoutes = [
  "https://rss.sasmex.net/api/v1/alerts/latest/",
  "https://rss.sasmex.net/api/v1/alerts/latest/cap/",
];

const acceptanceRules = [
  "URL publica sin login, token privado ni acceso no autorizado.",
  "Contenido parseable como RSS, Atom, CAP XML, JSON feed o equivalente util.",
  "Relacion clara con SASMEX, CIRES o alertas sismicas mexicanas.",
  "No duplicada de una fuente ya aceptada.",
  "Evidencia verificable: status HTTP, content-type, ultima entrada y fecha.",
];

const channels = [
  "Comunidades mexicanas de software libre y datos abiertos.",
  "Grupos de sismologia, proteccion civil y civic tech.",
  "Personas que usan RSS, Atom, CAP XML, FDSN o alertas publicas.",
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">$5 USD Reward - SASMEX RSS</p>
            <h1>Encuentra un RSS mexicano. Cobra por SPEI.</h1>
            <p className="lead">
              Recompensa de $5 USD para quien encuentre una fuente RSS, Atom,
              CAP XML o endpoint equivalente para ampliar y contrastar la API
              publica de SASMEX RSS.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#entrega">
                Enviar hallazgo
              </a>
              <a className="button" href="https://rss.sasmex.net/">
                Ver API actual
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
                <strong>$5 USD por fuente valida</strong>
                <p>Transferencia mexicana / SPEI</p>
              </div>
            </div>
            <div className="feed-card alt">
              <span className="feed-dot" />
              <div>
                <strong>Primero verificable gana</strong>
                <p>URL directa + evidencia tecnica</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="content-band">
        <div className="section-heading">
          <p className="eyebrow">Rutas conocidas</p>
          <h2>No mandes duplicados</h2>
        </div>
        <div className="route-list">
          {knownRoutes.map((route) => (
            <a key={route} href={route} rel="noreferrer" target="_blank">
              {route}
            </a>
          ))}
        </div>
        <p className="note">
          El feed CAP actual anuncia como self a https://rss.sasmex.net/sasmex.xml,
          pero esa ruta responde 404. Eso es bug potencial, no fuente nueva.
        </p>
      </section>

      <section className="rules-grid">
        <div>
          <p className="eyebrow">Que cuenta</p>
          <h2>Fuentes utiles, publicas y verificables</h2>
        </div>
        <ol>
          {acceptanceRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ol>
      </section>

      <section className="content-band two-col" id="entrega">
        <div>
          <p className="eyebrow">Entrega</p>
          <h2>Formato minimo</h2>
          <p>
            Pega esto junto con tu hallazgo. No publiques CLABE, banco, telefono
            ni datos personales; el pago se coordina en privado despues de
            aceptar la fuente.
          </p>
        </div>
        <pre className="submission-template">{`Nombre o alias:
Contacto privado:
URL directa del feed:
Tipo de fuente:
Relacion con SASMEX/CIRES/alerta sismica mexicana:
HTTP status:
Content-Type:
Ultima entrada visible:
Fecha/hora de la ultima entrada:
Notas tecnicas:`}</pre>
      </section>

      <section className="community-section">
        <div>
          <p className="eyebrow">Donde moverlo</p>
          <h2>La gente correcta lo puede resolver rapido</h2>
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
