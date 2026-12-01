import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function AgbView() {
  const [entered, setEntered] = useState(false);
  const [lang, setLang] = useState('de'); // 'de' | 'en'

  useEffect(() => {
    const timer = setTimeout(() => setEntered(true), 60);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const blocks = document.querySelectorAll('.legal-scroll-block');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    blocks.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [lang]);

  return (
    <main className="agb-page-wrapper">
      <style>{`
        .agb-page-wrapper {
          padding-top: 130px;
          padding-bottom: 160px;
          min-height: 100vh;
          background: #0A0A0C;
          color: var(--color-ivory, #FAF8F5);
          font-family: var(--font-sans, 'Inter', sans-serif);
        }

        .agb-container {
          width: 100%;
          max-width: 1000px;
          margin: 0 auto;
          padding: 0 clamp(20px, 4vw, 48px);
        }

        /* Top Navigation & Badge */
        .agb-top-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 28px;
          gap: 16px;
          flex-wrap: wrap;
        }

        .agb-back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          color: rgba(255, 255, 255, 0.5);
          font-size: 13px;
          font-weight: 500;
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .agb-back-link:hover {
          color: #FFAB00;
          transform: translateX(-3px);
        }

        .agb-nav-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .agb-badge {
          display: inline-block;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #FFAB00;
          background: rgba(255, 171, 0, 0.1);
          border: 1px solid rgba(255, 171, 0, 0.25);
          padding: 5px 12px;
          border-radius: 4px;
        }

        .agb-lang-toggle {
          display: inline-flex;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 4px;
          padding: 2px;
        }

        .agb-lang-btn {
          background: transparent;
          border: none;
          color: rgba(255, 255, 255, 0.5);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.06em;
          padding: 4px 10px;
          border-radius: 3px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .agb-lang-btn.active {
          background: #FFAB00;
          color: #0A0A0C;
        }

        /* Giant Main Title */
        .agb-main-title {
          font-family: var(--font-display, 'Space Grotesk', sans-serif);
          font-size: clamp(34px, 4.5vw, 68px);
          font-weight: 700;
          line-height: 1.05;
          letter-spacing: -0.03em;
          color: #FFFFFF;
          margin: 0 0 16px 0;
        }

        .agb-sub-synopsis {
          font-size: clamp(16px, 1.2vw, 19px);
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.65);
          margin-bottom: 40px;
        }

        /* Company Identification Box */
        .agb-company-card {
          background: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 8px;
          padding: 24px 28px;
          margin-bottom: 40px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 18px;
          font-size: 13.5px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.72);
        }

        .agb-company-field strong {
          color: #FFFFFF;
          display: block;
          font-size: 11.5px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 3px;
        }

        .agb-company-field a {
          color: #FFAB00;
          text-decoration: none;
        }

        .agb-company-field a:hover {
          text-decoration: underline;
        }

        /* Section Navigation Chips */
        .agb-nav-pills {
          display: flex;
          gap: 10px;
          margin-bottom: 56px;
          flex-wrap: wrap;
        }

        .agb-nav-pill-btn {
          font-size: 12.5px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.78);
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 8px 16px;
          border-radius: 9999px;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .agb-nav-pill-btn:hover {
          background: rgba(255, 171, 0, 0.15);
          border-color: #FFAB00;
          color: #FFAB00;
        }

        /* Section Clause Styling */
        .agb-part-block {
          margin-bottom: 56px;
        }

        .agb-clause {
          margin-bottom: 40px;
          padding-bottom: 32px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .agb-clause:last-child {
          border-bottom: none;
        }

        .agb-clause-title {
          font-family: var(--font-display, 'Space Grotesk', sans-serif);
          font-size: clamp(19px, 1.4vw, 23px);
          font-weight: 700;
          color: #FFFFFF;
          margin: 0 0 14px 0;
          letter-spacing: -0.015em;
        }

        .agb-clause-para {
          font-size: 15px;
          line-height: 1.75;
          color: rgba(255, 255, 255, 0.72);
          margin: 0 0 14px 0;
        }

        .agb-clause-para:last-child {
          margin-bottom: 0;
        }

        .agb-clause-para strong {
          color: #FFFFFF;
        }

        .agb-clause-para a {
          color: #FFAB00;
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        /* Footer Return Notice */
        .agb-footer-note {
          padding-top: 40px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          font-size: 13.5px;
          color: rgba(255, 255, 255, 0.5);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
        }

        .agb-scroll-top-btn {
          background: none;
          border: none;
          padding: 0;
          font: inherit;
          cursor: pointer;
          color: #FFAB00;
          text-decoration: none;
          transition: color 0.2s ease, text-shadow 0.2s ease;
        }

        .agb-scroll-top-btn:hover {
          color: #FFC043;
          text-shadow: 0 0 8px rgba(255, 171, 0, 0.6);
        }
      `}</style>

      <div className="agb-container">
        {/* Top Navigation */}
        <div className={`agb-top-nav legal-hero-fade ${entered ? 'is-entered' : ''} delay-1`}>
          <Link to="/" className="agb-back-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span>{lang === 'de' ? 'Zurück zur Startseite' : 'Back to Home'}</span>
          </Link>
          <div className="agb-nav-right">
            <div className="agb-lang-toggle" role="group" aria-label="Language selection">
              <button type="button" className={`agb-lang-btn ${lang === 'de' ? 'active' : ''}`} onClick={() => setLang('de')}>DE</button>
              <button type="button" className={`agb-lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>EN</button>
            </div>
            <span className="agb-badge">AGB / GTC</span>
          </div>
        </div>

        {/* Title */}
        <h1 className={`agb-main-title legal-hero-fade ${entered ? 'is-entered' : ''} delay-2`}>
          {lang === 'de' ? 'Allgemeine Geschäftsbedingungen' : 'Terms & Conditions'}
        </h1>
        <p className={`agb-sub-synopsis legal-hero-fade ${entered ? 'is-entered' : ''} delay-3`}>
          {lang === 'de'
            ? 'Allgemeine Geschäfts- und Nutzungsbedingungen (AGB) der 123 Factory GmbH für Webangebote, Innovationsplattformen sowie Beratungs- und Accelerationsprogramme.'
            : 'General Terms and Conditions (GTC) of 123 Factory GmbH for web offerings, innovation platforms, and venture acceleration & corporate innovation services. (Non-binding convenience translation — the German version is legally binding.)'}
        </p>

        {/* Company Identification Box */}
        <div className={`agb-company-card legal-hero-fade ${entered ? 'is-entered' : ''} delay-4`}>
          <div className="agb-company-field">
            <strong>{lang === 'de' ? 'Unternehmen' : 'Company'}</strong>
            123 Factory GmbH
          </div>
          <div className="agb-company-field">
            <strong>{lang === 'de' ? 'Geschäftsführung' : 'Managing Director'}</strong>
            Eunseo Yi
          </div>
          <div className="agb-company-field">
            <strong>{lang === 'de' ? 'Anschrift' : 'Address'}</strong>
            Bismarckstraße 10-12<br />
            10625 Berlin, {lang === 'de' ? 'Deutschland' : 'Germany'}
          </div>
          <div className="agb-company-field">
            <strong>{lang === 'de' ? 'Handelsregister' : 'Commercial Register'}</strong>
            Amtsgericht Charlottenburg<br />
            HRB 240832 B
          </div>
          <div className="agb-company-field">
            <strong>{lang === 'de' ? 'Umsatzsteuer-ID' : 'VAT ID (§ 27a UStG)'}</strong>
            DE352200962
          </div>
          <div className="agb-company-field">
            <strong>{lang === 'de' ? 'Kontakt & Web' : 'Contact & Web'}</strong>
            <a href="mailto:hello@123factory.de">hello@123factory.de</a><br />
            <a href="https://www.123factory.de" target="_blank" rel="noopener noreferrer">www.123factory.de</a>
          </div>
        </div>

        {/* Quick Anchor Navigation */}
        <div className={`agb-nav-pills legal-hero-fade ${entered ? 'is-entered' : ''} delay-5`}>
          <a href="#geltungsbereich" className="agb-nav-pill-btn">{lang === 'de' ? '§ 1 Geltungsbereich' : '§ 1 Scope'}</a>
          <a href="#leistungen" className="agb-nav-pill-btn">{lang === 'de' ? '§ 2 Leistungen' : '§ 2 Services'}</a>
          <a href="#vertragsschluss" className="agb-nav-pill-btn">{lang === 'de' ? '§ 3 Vertragsschluss' : '§ 3 Contract Formation'}</a>
          <a href="#nutzungsrechte" className="agb-nav-pill-btn">{lang === 'de' ? '§ 4 Nutzungsrechte' : '§ 4 IP & Usage Rights'}</a>
          <a href="#pflichten" className="agb-nav-pill-btn">{lang === 'de' ? '§ 5 Mitwirkung & Pflichten' : '§ 5 User Obligations'}</a>
          <a href="#verguetung" className="agb-nav-pill-btn">{lang === 'de' ? '§ 6 Vergütung' : '§ 6 Remuneration'}</a>
          <a href="#haftung" className="agb-nav-pill-btn">{lang === 'de' ? '§ 7 Haftung' : '§ 7 Liability'}</a>
          <a href="#vertraulichkeit" className="agb-nav-pill-btn">{lang === 'de' ? '§ 8 Vertraulichkeit & Datenschutz' : '§ 8 Confidentiality & Privacy'}</a>
          <a href="#schlussbestimmungen" className="agb-nav-pill-btn">{lang === 'de' ? '§ 9 Schlussbestimmungen' : '§ 9 Final Provisions'}</a>
        </div>

        {lang === 'de' ? (
          <section key="de" className="agb-part-block">
            <div id="geltungsbereich" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 1 Geltungsbereich und Anbieter</h2>
              <p className="agb-clause-para">
                (1) Diese Allgemeinen Geschäftsbedingungen (nachfolgend „AGB“) regeln die Nutzung des Online-Angebots der <strong>123 Factory GmbH</strong>, Bismarckstraße 10-12, 10625 Berlin (nachfolgend „123 Factory“) unter <a href="https://www.123factory.de" target="_blank" rel="noopener noreferrer">www.123factory.de</a> einschließlich zugehöriger Subdomains und digitaler Informationsplattformen (insbesondere Funding DB und Open Innovation Hub) sowie die Erbringung von Innovations-, Venture-Building-, Markteintritts- und Beratungsleistungen gegenüber Startups, Unternehmen und institutionellen Partnern (nachfolgend „Nutzer“ bzw. „Auftraggeber“).
              </p>
              <p className="agb-clause-para">
                (2) Unsere Programme, Plattformen und Beratungsleistungen richten sich vorrangig an Unternehmer im Sinne des § 14 BGB (Startups, Kapitalgesellschaften, Konzerne, Forschungseinrichtungen), juristische Personen des öffentlichen Rechts und öffentlich-rechtliche Sondervermögen. Soweit im Einzelfall natürliche Personen als Verbraucher (§ 13 BGB) unser Online-Angebot nutzen, bleiben zwingende gesetzliche Verbraucherschutzvorschriften unberührt.
              </p>
              <p className="agb-clause-para">
                (3) Abweichende, entgegenstehende oder ergänzende Allgemeine Geschäftsbedingungen des Auftraggebers werden nur dann und insoweit Vertragsbestandteil, als 123 Factory ihrer Geltung ausdrücklich in Textform zugestimmt hat. Individuelle Projekt-, Programm- oder Kooperationsverträge haben stets Vorrang vor diesen AGB.
              </p>
            </div>

            <div id="leistungen" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 2 Leistungsgegenstand</h2>
              <p className="agb-clause-para">
                (1) 123 Factory agiert als grenzüberschreitendes Venture-Studio, Startup-Accelerator und Corporate-Innovation-Partner zwischen Europa (insbesondere Deutschland) und Asien (insbesondere Republik Korea). Das Leistungsspektrum umfasst insbesondere:
              </p>
              <p className="agb-clause-para">
                a) die unentgeltliche Bereitstellung von Unternehmens-, Portfolio- und Ökosystem-Informationen auf der Website,<br />
                b) den Betrieb digitaler Informations- und Rechercheplattformen zu öffentlichen Förderprogrammen (Funding DB) sowie unternehmerischen Innovationsausschreibungen (Open Innovation Hub),<br />
                c) die Konzeption und Durchführung von Markteintritts-, Validierungs-, Scouting-, Matchmaking-, PoC- und Accelerationsprogrammen auf Grundlage gesonderter Einzelvereinbarungen.
              </p>
              <p className="agb-clause-para">
                (2) 123 Factory erbringt <strong>keine Rechts- oder Steuerberatungsleistungen</strong> im Sinne des Rechtsdienstleistungsgesetzes (RDG) oder des Steuerberatungsgesetzes (StBerG) sowie keine erlaubnispflichtigen Finanz- oder Wertpapierdienstleistungen. Soweit im Rahmen von Programmen auf rechtliche, regulatorische oder steuerliche Rahmenbedingungen hingewiesen wird, handelt es sich ausschließlich um allgemeine betriebswirtschaftliche Orientierungshinweise; eine Einzelfallprüfung erfolgt bei Bedarf ausschließlich durch entsprechend zugelassene Kooperationskanzleien auf Basis eigener Mandatsverhältnisse.
              </p>
              <p className="agb-clause-para">
                (3) Soweit 123 Factory unentgeltliche digitale Dienste oder Informationen bereitstellt, besteht kein Anspruch auf deren dauerhafte Verfügbarkeit, Vollständigkeit oder Aktualität. 123 Factory ist berechtigt, unentgeltliche Angebote jederzeit zu ändern, einzuschränken oder einzustellen.
              </p>
            </div>

            <div id="vertragsschluss" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 3 Vertragsschluss bei Programmen und Beratungsleistungen</h2>
              <p className="agb-clause-para">
                (1) Die Darstellung von Leistungen, Programmen und Kooperationsformaten auf dieser Website stellt kein rechtlich bindendes Angebot dar, sondern eine unverbindliche Aufforderung zur Kontaktaufnahme (invitatio ad offerendum).
              </p>
              <p className="agb-clause-para">
                (2) Ein kostenpflichtiges Beratungs-, Projekt- oder Programmverhältnis kommt ausschließlich durch ein individuelles Angebot von 123 Factory und dessen Annahme durch den Auftraggeber in Text- oder Schriftform bzw. durch Unterzeichnung eines gesonderten Projekt- oder Kooperationsvertrages zustande.
              </p>
              <p className="agb-clause-para">
                (3) Soweit 123 Factory Beratungs- oder Unterstützungsleistungen erbringt, handelt es sich — sofern nicht ausdrücklich schriftlich etwas anderes vereinbart ist — um Dienstleistungen im Sinne der §§ 611 ff. BGB. Die Erzielung eines bestimmten wirtschaftlichen Erfolges (etwa der Erhalt öffentlicher Fördermittel, der Abschluss von Pilotverträgen oder eine Finanzierungsrunde) wird nicht geschuldet.
              </p>
            </div>

            <div id="nutzungsrechte" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 4 Nutzungsrechte und Geistiges Eigentum</h2>
              <p className="agb-clause-para">
                (1) Sämtliche auf der Website und den zugehörigen Plattformen veröffentlichten Inhalte, Texte, Analysen, Datenbanken, Grafiken, Logos und Konzepte unterliegen dem Urheberrecht, Markenrecht sowie ggf. dem Datenbankschutzrecht der 123 Factory GmbH oder der jeweiligen Rechteinhaber.
              </p>
              <p className="agb-clause-para">
                (2) Das automatisierte Auslesen, Scraping, systematische Kopieren oder die kommerzielle Weiterverbreitung von Inhalten und Datenbankeinträgen (insbesondere aus der Funding DB oder dem Open Innovation Hub) ohne vorherige ausdrückliche Zustimmung von 123 Factory in Textform ist untersagt.
              </p>
              <p className="agb-clause-para">
                (3) An im Rahmen individueller Beratungs- oder Programmverträge erstellten Unterlagen erhält der Auftraggeber — vorbehaltlich vollständiger Zahlung einer vereinbarten Vergütung und sofern einzelvertraglich nichts Abweichendes geregelt ist — ein einfaches, nicht übertragbares Nutzungsrecht für eigene interne Geschäftszwecke.
              </p>
            </div>

            <div id="pflichten" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 5 Mitwirkungspflichten und Verantwortlichkeit des Nutzers</h2>
              <p className="agb-clause-para">
                (1) Bei Bewerbungen für Programme, Projektanfragen oder Kooperationsgesprächen verpflichtet sich der Nutzer bzw. Auftraggeber, wahrheitsgemäße und vollständige Angaben zu machen sowie erforderliche Mitwirkungsleistungen rechtzeitig zu erbringen.
              </p>
              <p className="agb-clause-para">
                (2) Der Nutzer sichert zu, dass von ihm übermittelte Unterlagen (z. B. Pitch-Decks, Unternehmensdaten, Logos oder technische Beschreibungen) frei von Rechten Dritter sind, die einer vertragsgemäßen Verwendung im Rahmen der angefragten Prüfung oder des vereinbarten Matchmakings entgegenstehen. Der Nutzer stellt 123 Factory von sämtlichen begründeten Ansprüchen Dritter frei, die auf einer schuldhaften Verletzung dieser Pflicht beruhen.
              </p>
            </div>

            <div id="verguetung" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 6 Vergütung und Zahlungsbedingungen</h2>
              <p className="agb-clause-para">
                (1) Der rein informative Abruf dieser Website ist kostenfrei.
              </p>
              <p className="agb-clause-para">
                (2) Für kostenpflichtige Beratungs-, Programm- oder Innovationsleistungen gelten die im jeweiligen Einzelangebot bzw. Projektvertrag vereinbarten Vergütungen. Gegenüber Unternehmern verstehen sich alle Preisangaben zuzüglich der jeweils geltenden gesetzlichen Umsatzsteuer, soweit diese anfällt.
              </p>
              <p className="agb-clause-para">
                (3) Sofern im Einzelvertrag nichts anderes vereinbart ist, sind Rechnungen innerhalb von vierzehn (14) Tagen ab Rechnungszugang ohne Abzug zur Zahlung fällig. Eine Aufrechnung gegen Forderungen von 123 Factory ist nur mit unbestrittenen oder rechtskräftig festgestellten Gegenforderungen zulässig.
              </p>
            </div>

            <div id="haftung" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 7 Haftung</h2>
              <p className="agb-clause-para">
                (1) 123 Factory haftet unbeschränkt für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit, die auf einer vorsätzlichen oder fahrlässigen Pflichtverletzung beruhen, sowie für sonstige Schäden, die auf Vorsatz, grober Fahrlässigkeit oder Arglist beruhen. Ebenso unberührt bleibt die zwingende gesetzliche Haftung (z. B. nach dem Produkthaftungsgesetz) sowie die Haftung bei Übernahme einer ausdrücklichen Garantie.
              </p>
              <p className="agb-clause-para">
                (2) Bei leicht fahrlässiger Verletzung wesentlicher Vertragspflichten, deren Erfüllung die ordnungsgemäße Durchführung des Vertrages überhaupt erst ermöglicht und auf deren Einhaltung der Vertragspartner regelmäßig vertrauen darf (Kardinalpflichten), ist die Haftung von 123 Factory der Höhe nach auf den bei Vertragsschluss vorhersehbaren, vertragstypischen Schaden begrenzt.
              </p>
              <p className="agb-clause-para">
                (3) Im Übrigen ist eine Haftung für leichte Fahrlässigkeit — insbesondere auch im Zusammenhang mit unentgeltlich bereitgestellten Informationen auf der Website oder in Förder- und Ausschreibungsübersichten — ausgeschlossen.
              </p>
              <p className="agb-clause-para">
                (4) Die vorstehenden Haftungsbeschränkungen gelten gleichermaßen zugunsten der gesetzlichen Vertreter, Mitarbeitenden und Erfüllungsgehilfen von 123 Factory.
              </p>
            </div>

            <div id="vertraulichkeit" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 8 Vertraulichkeit und Datenschutz</h2>
              <p className="agb-clause-para">
                (1) Die Parteien behandeln nicht öffentlich bekannte geschäftliche, technische und strategische Informationen, die ihnen im Rahmen einer Vertragsanbahnung oder Zusammenarbeit zugänglich gemacht werden, vertraulich. Eine Weitergabe von Startup- oder Projektunterlagen an potenzielle Corporate- oder Investorenpartner im Rahmen von Scouting- oder Matchmaking-Mandaten erfolgt nur im vereinbarten Umfang bzw. mit Einverständnis des jeweiligen Unternehmens.
              </p>
              <p className="agb-clause-para">
                (2) Informationen zur Verarbeitung personenbezogener Daten gemäß der Datenschutz-Grundverordnung (DSGVO) entnehmen Sie bitte unserer <Link to="/datenschutz">Datenschutzerklärung</Link>.
              </p>
            </div>

            <div id="schlussbestimmungen" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 9 Schlussbestimmungen und Streitbeilegung</h2>
              <p className="agb-clause-para">
                (1) Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts (CISG). Gegenüber Verbrauchern gilt diese Rechtswahl nur insoweit, als dadurch nicht der Schutz entzogen wird, der durch zwingende Bestimmungen des Rechts des Staates gewährt wird, in dem der Verbraucher seinen gewöhnlichen Aufenthalt hat. Maßgebliche Vertragssprache ist Deutsch; englischsprachige Fassungen dienen lediglich der Information.
              </p>
              <p className="agb-clause-para">
                (2) Ist der Auftraggeber Kaufmann, eine juristische Person des öffentlichen Rechts oder ein öffentlich-rechtliches Sondervermögen, oder hat er keinen allgemeinen Gerichtsstand in Deutschland, ist ausschließlicher Gerichtsstand für alle Streitigkeiten aus oder im Zusammenhang mit dem Vertragsverhältnis Berlin (Sitz der 123 Factory GmbH).
              </p>
              <p className="agb-clause-para">
                (3) Hinweis gemäß § 36 Verbraucherstreitbeilegungsgesetz (VSBG): Die 123 Factory GmbH ist weder bereit noch verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
              </p>
              <p className="agb-clause-para">
                (4) Sollten einzelne Bestimmungen dieser AGB ganz oder teilweise unwirksam sein oder werden, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt. Anstelle der unwirksamen Bestimmung gelten die einschlägigen gesetzlichen Vorschriften.
              </p>
            </div>
          </section>
        ) : (
          <section key="en" className="agb-part-block">
            <div id="geltungsbereich" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 1 Scope of Application and Provider</h2>
              <p className="agb-clause-para">
                (1) These General Terms and Conditions (hereinafter “GTC”) govern the use of the online presence of <strong>123 Factory GmbH</strong>, Bismarckstraße 10-12, 10625 Berlin, Germany (hereinafter “123 Factory”) under <a href="https://www.123factory.de" target="_blank" rel="noopener noreferrer">www.123factory.de</a> including associated subdomains and digital platforms (in particular Funding DB and Open Innovation Hub), as well as the provision of venture building, startup acceleration, market entry, and corporate innovation services to startups, enterprises, and institutional partners (hereinafter “Users” or “Clients”).
              </p>
              <p className="agb-clause-para">
                (2) Our programs, platforms, and advisory offerings are directed primarily at entrepreneurs and businesses within the meaning of Section 14 of the German Civil Code (BGB), legal entities under public law, and special funds under public law. Where natural persons access our website as consumers (Section 13 BGB), mandatory statutory consumer protection provisions remain unaffected.
              </p>
              <p className="agb-clause-para">
                (3) Deviating, conflicting, or supplementary terms and conditions of the Client shall apply only if and to the extent 123 Factory has expressly agreed to their validity in text form. Individual project, program, or cooperation agreements always take precedence over these GTC.
              </p>
            </div>

            <div id="leistungen" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 2 Scope of Services</h2>
              <p className="agb-clause-para">
                (1) 123 Factory operates as a cross-border venture studio, startup accelerator, and corporate innovation partner connecting Europe (in particular Germany) and Asia (in particular the Republic of Korea). Its activities comprise in particular:
              </p>
              <p className="agb-clause-para">
                a) providing free corporate, portfolio, and ecosystem information via this website,<br />
                b) operating digital intelligence platforms covering public R&amp;D funding programs (Funding DB) and corporate innovation challenges (Open Innovation Hub),<br />
                c) designing and executing market-entry, validation, scouting, matchmaking, PoC, and acceleration programs based on separate individual agreements.
              </p>
              <p className="agb-clause-para">
                (2) 123 Factory does <strong>not provide legal or tax advisory services</strong> within the meaning of the German Legal Services Act (RDG) or the German Tax Consultancy Act (StBerG), nor any regulated financial or investment brokerage services. Any references to legal, regulatory, or tax frameworks within programs serve solely as general business orientation; specific legal or tax advice is rendered exclusively by duly licensed external law or tax firms under separate mandates where required.
              </p>
              <p className="agb-clause-para">
                (3) Where 123 Factory provides digital services or information free of charge, Users have no claim to uninterrupted availability, completeness, or ongoing updates. 123 Factory reserves the right to modify, restrict, or discontinue free offerings at any time.
              </p>
            </div>

            <div id="vertragsschluss" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 3 Conclusion of Contract for Programs and Advisory Services</h2>
              <p className="agb-clause-para">
                (1) The presentation of services, programs, and collaboration formats on this website does not constitute a legally binding offer, but rather a non-binding invitation to get in touch (invitatio ad offerendum).
              </p>
              <p className="agb-clause-para">
                (2) Any fee-based advisory, project, or program relationship is established exclusively through an individual proposal issued by 123 Factory and accepted by the Client in text or written form, or by executing a dedicated project or cooperation agreement.
              </p>
              <p className="agb-clause-para">
                (3) Unless expressly agreed otherwise in writing, advisory and execution support provided by 123 Factory constitutes a contract for services pursuant to Sections 611 et seq. BGB (Dienstvertrag). 123 Factory does not warrant a specific commercial outcome (such as the award of public grants, execution of pilot contracts, or closing of financing rounds).
              </p>
            </div>

            <div id="nutzungsrechte" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 4 Intellectual Property and Usage Rights</h2>
              <p className="agb-clause-para">
                (1) All content, texts, analyses, databases, graphics, logos, and methodologies published on the website and its affiliated platforms are protected by copyright, trademark law, and database rights held by 123 Factory GmbH or the respective rights holders.
              </p>
              <p className="agb-clause-para">
                (2) Automated extraction, web scraping, systematic copying, or commercial redistribution of website content or database entries (in particular from Funding DB or Open Innovation Hub) without prior express consent from 123 Factory in text form is strictly prohibited.
              </p>
              <p className="agb-clause-para">
                (3) Subject to full payment of any agreed remuneration and unless stipulated otherwise in an individual agreement, the Client receives a non-exclusive, non-transferable right to use deliverables created under an individual engagement for its own internal business purposes.
              </p>
            </div>

            <div id="pflichten" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 5 User Obligations and Cooperation</h2>
              <p className="agb-clause-para">
                (1) When submitting program applications, project inquiries, or partnership proposals, the User or Client undertakes to provide accurate and complete information and to fulfill required cooperation duties in a timely manner.
              </p>
              <p className="agb-clause-para">
                (2) The User warrants that materials submitted (e.g., pitch decks, corporate data, logos, or technical descriptions) do not infringe third-party rights that would preclude their intended evaluation or agreed matchmaking use. The User indemnifies 123 Factory against substantiated third-party claims resulting from a culpable breach of this obligation.
              </p>
            </div>

            <div id="verguetung" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 6 Remuneration and Payment Terms</h2>
              <p className="agb-clause-para">
                (1) Purely informational browsing of this website is free of charge.
              </p>
              <p className="agb-clause-para">
                (2) Fee-based advisory, acceleration, or corporate innovation services are governed by the fees specified in the respective individual proposal or agreement. Toward business clients, all fees are quoted net of applicable statutory VAT unless stated otherwise.
              </p>
              <p className="agb-clause-para">
                (3) Unless agreed otherwise in an individual contract, invoices are payable without deduction within fourteen (14) days of receipt. Offsetting against receivables of 123 Factory is permitted only with undisputed counterclaims or claims established by final court judgment.
              </p>
            </div>

            <div id="haftung" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 7 Liability</h2>
              <p className="agb-clause-para">
                (1) 123 Factory is liable without limitation for damages resulting from injury to life, body, or health caused by intentional or negligent breach of duty, as well as for any other damages caused by intent, gross negligence, or fraudulent intent. Mandatory statutory liability (such as under the German Product Liability Act) and liability under any express guarantee remain unaffected.
              </p>
              <p className="agb-clause-para">
                (2) In the event of a slightly negligent breach of essential contractual obligations whose fulfillment is indispensable for the proper execution of the contract and on whose observance the Client may regularly rely (cardinal obligations), 123 Factory’s liability is limited in amount to the foreseeable, contract-typical damage at the time the contract was concluded.
              </p>
              <p className="agb-clause-para">
                (3) Any further liability for slight negligence — in particular in connection with free informational content on this website or public funding and innovation call overviews — is excluded.
              </p>
              <p className="agb-clause-para">
                (4) The foregoing limitations of liability apply equally in favor of the statutory representatives, employees, and vicarious agents of 123 Factory.
              </p>
            </div>

            <div id="vertraulichkeit" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 8 Confidentiality and Data Protection</h2>
              <p className="agb-clause-para">
                (1) Both parties shall treat non-public commercial, technical, and strategic information disclosed in the course of pre-contractual discussions or collaboration as confidential. Startup or project materials are shared with prospective corporate or investor partners within scouting or matchmaking mandates only within the agreed scope or with the respective company’s consent.
              </p>
              <p className="agb-clause-para">
                (2) Detailed information regarding the processing of personal data in accordance with the General Data Protection Regulation (GDPR) is available in our <Link to="/datenschutz">Privacy Policy</Link>.
              </p>
            </div>

            <div id="schlussbestimmungen" className="agb-clause legal-scroll-block">
              <h2 className="agb-clause-title">§ 9 Final Provisions and Dispute Resolution</h2>
              <p className="agb-clause-para">
                (1) These GTC and any contractual relationships governed by them are subject to the laws of the Federal Republic of Germany, excluding the UN Convention on Contracts for the International Sale of Goods (CISG). Toward consumers, this choice of law applies only insofar as it does not deprive the consumer of protection afforded by mandatory provisions of the law of their country of habitual residence. The authoritative contract language is German; this English version is provided for convenience only.
              </p>
              <p className="agb-clause-para">
                (2) If the Client is a merchant (Kaufmann), a legal entity under public law, or a special fund under public law, or has no general place of jurisdiction in Germany, the exclusive place of jurisdiction for all disputes arising out of or in connection with the contractual relationship shall be Berlin, Germany (registered office of 123 Factory GmbH).
              </p>
              <p className="agb-clause-para">
                (3) Notice pursuant to Section 36 of the German Consumer Dispute Resolution Act (VSBG): 123 Factory GmbH is neither willing nor obligated to participate in dispute resolution proceedings before a consumer arbitration board.
              </p>
              <p className="agb-clause-para">
                (4) Should individual provisions of these GTC be or become invalid in whole or in part, the validity of the remaining provisions shall remain unaffected. Statutory provisions shall apply in place of any invalid clause.
              </p>
            </div>
          </section>
        )}

        {/* Footer Note */}
        <div className="agb-footer-note legal-scroll-block">
          <span>{lang === 'de' ? 'Stand: Dezember 2026 · 123 Factory GmbH' : 'Last updated: December 2026 · 123 Factory GmbH'}</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="agb-scroll-top-btn"
          >
            &uarr; {lang === 'de' ? 'Zurück nach oben' : 'Back to top'}
          </button>
        </div>
      </div>
    </main>
  );
}
