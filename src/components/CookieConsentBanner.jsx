import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const CONSENT_STORAGE_KEY = '123factory_cookie_consent';
const ATTRIBUTION_SCRIPT_SRC = 'https://subscribe-forms.beehiiv.com/attribution.js';
const CF_BEACON_SRC = 'https://static.cloudflareinsights.com/beacon.min.js';
const CF_BEACON_CONFIG = JSON.stringify({
  token: 'f58e319c74b84c0c81c6cafe4e5f2f22',
  spa: true,
});
export const OPEN_COOKIE_SETTINGS_EVENT = '123factory:open-cookie-settings';

function loadAnalyticsScriptsOnce() {
  if (typeof document === 'undefined') return;

  if (!document.querySelector(`script[src="${ATTRIBUTION_SCRIPT_SRC}"]`)) {
    const attributionScript = document.createElement('script');
    attributionScript.type = 'text/javascript';
    attributionScript.async = true;
    attributionScript.src = ATTRIBUTION_SCRIPT_SRC;
    document.body.appendChild(attributionScript);
  }

  if (!document.querySelector(`script[src="${CF_BEACON_SRC}"]`)) {
    const cfScript = document.createElement('script');
    cfScript.type = 'module';
    cfScript.src = CF_BEACON_SRC;
    cfScript.setAttribute('data-cf-beacon', CF_BEACON_CONFIG);
    document.body.appendChild(cfScript);
  }
}

function readStoredConsent() {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return val === 'accepted' || val === 'rejected' ? val : null;
  } catch {
    return null;
  }
}

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = readStoredConsent();
    if (saved === 'accepted') {
      loadAnalyticsScriptsOnce();
      setVisible(false);
    } else if (saved === 'rejected') {
      setVisible(false);
    } else {
      setVisible(true);
    }

    const handleOpen = () => setVisible(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
  }, []);

  const handleChoice = (choice) => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // ignore storage errors
    }
    if (choice === 'accepted') {
      loadAnalyticsScriptsOnce();
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="cookie-banner-wrap"
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
    >
      <style>{`
        .cookie-banner-wrap {
          position: fixed;
          left: 50%;
          bottom: 24px;
          transform: translateX(-50%);
          width: min(680px, calc(100vw - 32px));
          z-index: 1000;
          background: rgba(18, 18, 22, 0.94);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 14px;
          padding: 20px 24px;
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
          display: flex;
          flex-direction: column;
          gap: 16px;
          font-family: var(--font-sans, 'Inter', sans-serif);
          color: #FFFFFF;
        }

        .cookie-banner-text {
          margin: 0;
          font-size: 13.5px;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.8);
        }

        .cookie-banner-link {
          color: #FFAB00;
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        .cookie-banner-actions {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .cookie-banner-btn {
          height: 42px;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.28);
          background: rgba(255, 255, 255, 0.08);
          color: #FFFFFF;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: 13.5px;
          font-weight: 600;
          letter-spacing: -0.01em;
          cursor: pointer;
          transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }

        .cookie-banner-btn:hover {
          background: #FFFFFF;
          border-color: #FFFFFF;
          color: #141414;
        }

        .cookie-banner-btn:focus-visible {
          outline: 2px solid #FFAB00;
          outline-offset: 2px;
        }

        @media (max-width: 520px) {
          .cookie-banner-wrap {
            bottom: 16px;
            padding: 18px 18px;
          }
        }
      `}</style>

      <p className="cookie-banner-text">
        We use essential storage to keep this site working and, only with your consent, optional analytics and attribution cookies (e.g., newsletter attribution). You can change your choice anytime in the footer. Learn more in our{' '}
        <Link to="/datenschutz" className="cookie-banner-link">
          Datenschutz
        </Link>
        .
      </p>

      <div className="cookie-banner-actions">
        <button
          type="button"
          className="cookie-banner-btn"
          onClick={() => handleChoice('rejected')}
        >
          Reject
        </button>
        <button
          type="button"
          className="cookie-banner-btn"
          onClick={() => handleChoice('accepted')}
        >
          Accept all
        </button>
      </div>
    </div>
  );
}
