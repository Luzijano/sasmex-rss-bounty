"use client";

const shareText =
  "$5 USD Reward: find one public Mexican RSS/Atom/CAP feed related to SASMEX, CIRES, or Mexican seismic alerts. Payment via SPEI or PayPal.";

export function SharePanel() {
  const encodedText = encodeURIComponent(shareText);
  const encodedUrl =
    typeof window === "undefined" ? "" : encodeURIComponent(window.location.href);

  return (
    <section className="share-panel" aria-labelledby="share-title">
      <div>
        <p className="eyebrow">Fast sharing</p>
        <h2 id="share-title">Help it circulate</h2>
        <p>
          Share the bounty with open-data, seismology, RSS, civic-tech, and
          Mexican developer communities.
        </p>
      </div>

      <div className="share-actions" aria-label="Opciones para compartir">
        <a
          className="button primary"
          href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
          rel="noreferrer"
          target="_blank"
        >
          Post on X
        </a>
        <a
          className="button"
          href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
          rel="noreferrer"
          target="_blank"
        >
          Send on WhatsApp
        </a>
        <a
          className="button"
          href={`mailto:?subject=${encodeURIComponent("Reto SASMEX RSS")}&body=${encodedText}%0A%0A${encodedUrl}`}
        >
          Send by email
        </a>
      </div>

      <pre className="copy-block">{shareText}</pre>
    </section>
  );
}
