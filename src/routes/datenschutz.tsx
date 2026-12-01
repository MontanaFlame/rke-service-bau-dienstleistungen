import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title: "Datenschutz – RKE-Service" },
      { name: "description", content: "Datenschutzhinweise von RKE-Service zu Kontaktanfragen, Hosting, Besucherstatistiken und Schriftarten." },
      { property: "og:title", content: "Datenschutz – RKE-Service" },
      { property: "og:description", content: "Wie RKE-Service Daten bei Webseitenbesuchen und Kontaktanfragen verarbeitet." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  component: Datenschutz,
});

function Datenschutz() {
  const sectionCls = "mt-10 space-y-4 leading-relaxed text-muted-foreground";
  const headingCls = "text-xl font-bold text-primary";
  const linkCls = "text-primary underline underline-offset-4";

  return (
    <SiteShell>
      <article className="mx-auto w-full max-w-3xl px-6 py-14 md:py-20">
        <p className="text-sm font-semibold text-accent">RKE-Service</p>
        <h1 className="mt-2 text-4xl font-bold text-primary">Datenschutz</h1>
        <p className="mt-6 border-l-4 border-accent bg-muted px-4 py-3 text-sm leading-relaxed">Entwurf: Die Angaben zum rechtlichen Verantwortlichen und dessen Anschrift fehlen noch. Vor der Veröffentlichung sind diese Hinweise einschließlich der Rechtsgrundlagen und möglicher Übermittlungen in Drittländer rechtlich zu prüfen.</p>

        <section className={sectionCls}>
          <h2 className={headingCls}>1. Verantwortlicher und Kontakt</h2>
          <p>RKE-Service – Bau &amp; Dienstleistungen aller Art<br />Rechtlicher Verantwortlicher: Folgt in Kürze<br />Anschrift: Folgt in Kürze<br />Telefon: Folgt in Kürze</p>
          <p>Bei Fragen zum Datenschutz erreichen Sie uns unter <a className={linkCls} href="mailto:info@rke-service.de">info@rke-service.de</a>. Weitere Anbieterangaben finden Sie im <Link className={linkCls} to="/impressum">Impressum</Link>.</p>
        </section>

        <section className={sectionCls}>
          <h2 className={headingCls}>2. E-Mail und Terminanfragen</h2>
          <p>Das Terminformular verarbeitet Ihren Namen, Ihre E-Mail-Adresse, Telefonnummer, Ihren Wunschtermin und die Tageszeit, gegebenenfalls den Projektort sowie Ihr Anliegen ausschließlich in der geöffneten Seite. Die Webseite speichert diese Angaben nicht in einer Datenbank und übermittelt sie nicht über einen Formularserver.</p>
          <p>Beim Absenden öffnet sich Ihr E-Mail-Programm mit einer vorausgefüllten Nachricht an info@rke-service.de. Erst wenn Sie die E-Mail dort selbst versenden, erhalten wir Ihre Anfrage. Ihr E-Mail-Programm und die beteiligten E-Mail-Anbieter verarbeiten die Nachricht nach ihren eigenen Datenschutzbedingungen.</p>
          <p>Wir verwenden eingehende Nachrichten zur Bearbeitung Ihrer Anfrage und gegebenenfalls zur Vorbereitung oder Durchführung eines Vertrags (Art. 6 Abs. 1 lit. b DSGVO). Sonstige Anfragen bearbeiten wir auf Grundlage unseres berechtigten Interesses an der Kommunikation (Art. 6 Abs. 1 lit. f DSGVO). Empfänger sind RKE-Service und die für den E-Mail-Betrieb eingesetzten Anbieter. Den konkreten Anbieter ergänzen wir nach Klärung.</p>
          <p>Nachrichten werden gelöscht, sobald sie für die Bearbeitung nicht mehr erforderlich sind, sofern keine gesetzlichen Aufbewahrungspflichten oder berechtigten Gründe für eine weitere Aufbewahrung bestehen.</p>
        </section>

        <section className={sectionCls}>
          <h2 className={headingCls}>3. Hosting und notwendiges Cookie</h2>
          <p>Diese Webseite wird über Lovable bereitgestellt. Beim Aufruf werden technisch notwendige Verbindungsdaten, insbesondere Ihre IP-Adresse und die angeforderte Seite, an die Hosting-Infrastruktur übermittelt, damit die Seite ausgeliefert werden kann. Zweck ist die sichere und zuverlässige Bereitstellung der Webseite; Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Die nachfolgenden Aussagen zur Nicht-Speicherung von IP-Adressen beziehen sich auf die Besucherstatistik, nicht auf sämtliche technischen Hosting-Vorgänge.</p>
          <p>Unser Hosting-Anbieter setzt ein unbedingt erforderliches Cookie. Es stellt sicher, dass jede von Ihnen geladene Seite aus derselben Version der Webseite stammt. Es enthält keine Informationen über Sie und läuft innerhalb von 7 Tagen ab. Es dient ausschließlich der technischen Bereitstellung (§ 25 Abs. 2 Nr. 2 TDDDG).</p>
          <p>Informationen zur Verarbeitung durch Lovable finden Sie in der <a className={linkCls} href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Lovable</a>.</p>
        </section>

        <section className={sectionCls}>
          <h2 className={headingCls}>4. Besucherstatistiken von Lovable</h2>
          <p>Auf der veröffentlichten Webseite nutzen wir Lovables Besucherstatistik zur Auswertung der Nutzung und zur Verbesserung von Geschwindigkeit und Zuverlässigkeit. Sie verwendet keine Cookies, speichert nichts auf Ihrem Gerät, bewahrt keine IP-Adressen auf und identifiziert keine Besucher.</p>
          <p>Erfasst werden die besuchten Seiten, die Herkunft der Besuche, das Land, Browser, Betriebssystem und Gerätetyp, die Aufenthaltsdauer, die Ladegeschwindigkeit und Fehler. Außerdem werden Klicks auf Schaltflächen und Links erfasst. Fehlerberichte der Webseite sind in der Fehlererfassung enthalten.</p>
          <p>Wir erfassen Klicks und andere Aktionen bei allen Besuchern, außer Ihr Browser sendet ein Global-Privacy-Control-Signal.</p>
          <p>Wir zählen grundlegende Besuchsstatistiken für jeden Besucher: besuchte Seiten, Zeit auf der Seite, Seitengeschwindigkeit und Fehler. Das geschieht ohne Cookies und identifiziert Sie nicht.</p>
          <p>Detaillierte Daten werden 90 Tage und tägliche Zusammenfassungen ein Jahr aufbewahrt. Die Vorschau im Editor wird nicht als Besuch gezählt.</p>
          <p>Lovable erhebt diese Daten für uns. <a className={linkCls} href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Lovables Datenschutzerklärung</a> erläutert, wie Lovable damit umgeht. Als Rechtsgrundlage ist unser berechtigtes Interesse an der Verbesserung der Webseite vorgesehen (Art. 6 Abs. 1 lit. f DSGVO); die Zulässigkeit der konkreten Erfassung ist vor Veröffentlichung zu prüfen.</p>
        </section>

        <section className={sectionCls}>
          <h2 className={headingCls}>5. Google Fonts</h2>
          <p>Die Schriftart Archivo wird derzeit von Google Fonts geladen. Ihr Browser verbindet sich dafür mit Google-Servern. Dabei erhält Google insbesondere Ihre IP-Adresse sowie technische Anfragedaten, etwa Browserinformationen und die Herkunft der Anfrage. Anders als bei der Besucherstatistik ist diese Verbindung nicht anonym.</p>
          <p>Anbieter ist Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Eine Verarbeitung durch Google LLC in den USA ist möglich. Zweck ist die einheitliche Darstellung der Schrift. Die Rechtsgrundlage und Voraussetzungen für eine etwaige Drittlandübermittlung sind vor Veröffentlichung noch zu klären.</p>
          <p>Weitere Informationen, auch zu Speicherdauer und Übermittlungen, finden Sie bei <a className={linkCls} href="https://developers.google.com/fonts/faq/privacy" target="_blank" rel="noopener noreferrer">Google Fonts</a> und in <a className={linkCls} href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Googles Datenschutzerklärung</a>.</p>
        </section>

        <section className={sectionCls}>
          <h2 className={headingCls}>6. Ihre Rechte</h2>
          <p>Sie haben nach den gesetzlichen Voraussetzungen das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit. Soweit eine Verarbeitung auf Einwilligung beruht, können Sie diese jederzeit mit Wirkung für die Zukunft widerrufen.</p>
          <p>Sie können einer Verarbeitung auf Grundlage berechtigter Interessen aus Gründen, die sich aus Ihrer besonderen Situation ergeben, widersprechen (Art. 21 DSGVO). Für Anliegen zu Ihren Daten schreiben Sie an <a className={linkCls} href="mailto:info@rke-service.de">info@rke-service.de</a>.</p>
          <p>Sie können sich außerdem bei einer Datenschutzaufsichtsbehörde beschweren, insbesondere in dem Mitgliedstaat Ihres gewöhnlichen Aufenthalts, Ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes.</p>
        </section>
      </article>
    </SiteShell>
  );
}