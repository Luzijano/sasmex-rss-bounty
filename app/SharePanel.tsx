"use client";

const shareText =
  "Reto SASMEX RSS: encuentra feeds publicos RSS/Atom/CAP sobre SASMEX, CIRES o alertas sismicas mexicanas. Pago por fuente valida via SPEI.";

export function SharePanel() {
  const encodedText = encodeURIComponent(shareText);
  const encodedUrl =
    typeof window === "undefined" ? "" : encodeURIComponent(window.location.href);

  return (
    <section className="share-panel" aria-labelledby="share-title">
      <div>
        <p className="eyebrow">Difusion rapida</p>
        <h2 id="share-title">Hazlo circular</h2>
        <p>
          Comparte el reto con gente de datos abiertos, sismologia, RSS, civic
          tech y comunidades mexicanas de desarrollo.
        </p>
      </div>

      <div className="share-actions" aria-label="Opciones para compartir">
        <a
          className="button primary"
          href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
          rel="noreferrer"
          target="_blank"
        >
          Publicar en X
        </a>
        <a
          className="button"
          href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
          rel="noreferrer"
          target="_blank"
        >
          Enviar por WhatsApp
        </a>
        <a
          className="button"
          href={`mailto:?subject=${encodeURIComponent("Reto SASMEX RSS")}&body=${encodedText}%0A%0A${encodedUrl}`}
        >
          Enviar por correo
        </a>
      </div>

      <pre className="copy-block">{shareText}</pre>
    </section>
  );
}
