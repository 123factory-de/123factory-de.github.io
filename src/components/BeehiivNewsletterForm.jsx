import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const STORAGE_KEY = '123factory_newsletter_region';

const BEEHIIV_FORMS = {
  kr: {
    id: '76fb61f6-ecee-4a83-80d2-88fa7f9b91c2',
    label: 'KR Newsletter',
    ariaLabel: 'Switch newsletter form to KR Newsletter (Korean)',
    description: '한국 독자를 위한 한국어 뉴스레터예요. 유럽 스타트업·산업·투자 소식을 전합니다.',
  },
  de: {
    id: '698acf95-9223-435e-9c34-ed7dcaba60a3',
    label: 'EU Newsletter',
    ariaLabel: 'Switch newsletter form to EU Newsletter (German)',
    description: 'For EU readers: Korean startup, industry, and investment news, in English.',
  },
};

function detectDefaultRegion() {
  if (typeof window === 'undefined') return 'de';

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'kr' || saved === 'de') return saved;
  } catch {
    // ignore storage errors
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === 'Asia/Seoul') return 'kr';
  } catch {
    // ignore Intl errors
  }

  const languages = Array.isArray(navigator.languages) && navigator.languages.length > 0
    ? navigator.languages
    : [navigator.language || ''];

  if (languages.some((lang) => typeof lang === 'string' && lang.toLowerCase().startsWith('ko'))) {
    return 'kr';
  }

  return 'de';
}

export default function BeehiivNewsletterForm() {
  const [region, setRegion] = useState(detectDefaultRegion);
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef(null);

  const handleSelectRegion = (next) => {
    if (next === region) return;
    setRegion(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    setIsLoaded(false);

    // Clear previous form completely so only the selected form is ever loaded.
    container.innerHTML = '';

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://subscribe-forms.beehiiv.com/v3/loader.js';
    script.setAttribute('data-beehiiv-form', BEEHIIV_FORMS[region].id);

    const markReady = () => {
      if (!cancelled) setIsLoaded(true);
    };

    const observer = new MutationObserver(() => {
      if (container.querySelector('iframe, form')) {
        markReady();
        observer.disconnect();
      }
    });

    observer.observe(container, { childList: true, subtree: true });

    script.addEventListener('load', () => {
      // Wait briefly for the embed iframe/form to mount; fallback if already rendered
      window.setTimeout(markReady, 400);
    });
    script.addEventListener('error', markReady);

    container.appendChild(script);

    return () => {
      cancelled = true;
      observer.disconnect();
      container.innerHTML = '';
    };
  }, [region]);

  return (
    <div className="beehiiv-newsletter-wrap">
      <div className="beehiiv-header-row">
        <div className="footer-form-title" style={{ margin: 0 }}>
          Join our mailing list
        </div>
        <div className="beehiiv-region-toggle" role="group" aria-label="Newsletter language">
          {(['kr', 'de']).map((key) => {
            const active = region === key;
            return (
              <button
                key={key}
                type="button"
                className={`beehiiv-region-btn ${active ? 'is-active' : ''}`}
                aria-pressed={active}
                aria-label={BEEHIIV_FORMS[key].ariaLabel}
                onClick={() => handleSelectRegion(key)}
              >
                {BEEHIIV_FORMS[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="beehiiv-region-desc">
        {BEEHIIV_FORMS[region].description}
      </p>

      <div className="beehiiv-form-slot">
        {!isLoaded && (
          <div className="beehiiv-form-skeleton" aria-hidden="true">
            <span className="beehiiv-skeleton-bar" />
          </div>
        )}
        <div ref={containerRef} className="beehiiv-embed-mount" />
      </div>

      <p style={{ margin: '14px 0 0 0', fontSize: '12px', color: 'rgba(255, 255, 255, 0.72)', lineHeight: 1.55 }}>
        By subscribing, you agree to receive updates in accordance with our{' '}
        <Link
          to="/datenschutz"
          style={{ color: 'rgba(255, 255, 255, 0.82)', textDecoration: 'underline', textUnderlineOffset: '2px' }}
        >
          Privacy Policy
        </Link>
        .
      </p>

      <style>{`
        .beehiiv-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px 12px;
          margin-bottom: 14px;
        }

        .beehiiv-region-desc {
          margin: 0 0 18px 0;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: 13px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.72);
          word-break: keep-all;
        }

        .beehiiv-region-toggle {
          display: inline-flex;
          align-items: center;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 9999px;
          padding: 3px;
          flex-shrink: 0;
        }

        .beehiiv-region-btn {
          background: transparent;
          border: none;
          color: rgba(255, 255, 255, 0.62);
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.02em;
          padding: 5px 12px;
          border-radius: 9999px;
          cursor: pointer;
          white-space: nowrap;
          transition: background-color 0.2s ease, color 0.2s ease, font-weight 0.2s ease;
        }

        .beehiiv-region-btn:hover {
          color: #FFFFFF;
        }

        .beehiiv-region-btn.is-active {
          background: #FFAB00;
          color: #141414;
          font-weight: 700;
        }

        .beehiiv-form-slot {
          position: relative;
          min-height: 52px;
          width: 100%;
        }

        .beehiiv-embed-mount {
          min-height: 52px;
          width: 100%;
        }

        .beehiiv-form-skeleton {
          position: absolute;
          inset: 0;
          min-height: 52px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.04);
          overflow: hidden;
          display: flex;
          align-items: center;
          padding: 0 14px;
          pointer-events: none;
        }

        .beehiiv-skeleton-bar {
          display: block;
          width: 100%;
          height: 16px;
          border-radius: 4px;
          background: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.06) 25%,
            rgba(255, 255, 255, 0.14) 50%,
            rgba(255, 255, 255, 0.06) 75%
          );
          background-size: 200% 100%;
          animation: beehiivShimmer 1.4s ease-in-out infinite;
        }

        @keyframes beehiivShimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  );
}
