import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { title: "Impressum – RKE-Service" },
      { name: "description", content: "Anbieterangaben und Kontakt zu RKE-Service." },
      { property: "og:title", content: "Impressum – RKE-Service" },
      { property: "og:description", content: "Anbieterangaben und Kontakt zu RKE-Service." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  component: Impressum,
});

function Impressum() {
  return (
    <SiteShell>
      <article className="mx-auto w-full max-w-3xl px-6 py-14 md:py-20">
        <p className="text-sm font-semibold text-accent">RKE-Service</p>
        <h1 className="mt-2 text-4xl font-bold text-primary">Impressum</h1>
        <p className="mt-6 border-l-4 border-accent bg-muted px-4 py-3 text-sm leading-relaxed">
          Diese Angaben sind noch unvollständig. Vor der Veröffentlichung müssen der rechtliche Betreiber,
          die Rechtsform und die ladungsfähige Anschrift ergänzt sowie weitere Pflichtangaben geprüft werden.
        </p>
        <section className="mt-10">
          <h2 className="text-xl font-bold text-primary">Angaben gemäß § 5 DDG</h2>
          <dl className="mt-5 space-y-5 leading-relaxed">
            <div><dt className="font-semibold">Geschäftsbezeichnung</dt><dd>RKE-Service – Bau &amp; Dienstleistungen aller Art</dd></div>
            <div><dt className="font-semibold">Rechtlicher Betreiber und Rechtsform</dt><dd className="text-muted-foreground">Folgt in Kürze</dd></div>
            <div><dt className="font-semibold">Anschrift</dt><dd className="text-muted-foreground">Folgt in Kürze</dd></div>
          </dl>
        </section>
        <section className="mt-10">
          <h2 className="text-xl font-bold text-primary">Kontakt</h2>
          <dl className="mt-5 space-y-5 leading-relaxed">
            <div><dt className="font-semibold">E-Mail</dt><dd><a href="mailto:info@rke-service.de" className="text-primary underline underline-offset-4">info@rke-service.de</a></dd></div>
            <div><dt className="font-semibold">Telefon</dt><dd className="text-muted-foreground">Folgt in Kürze</dd></div>
          </dl>
        </section>
        <section className="mt-10 leading-relaxed">
          <h2 className="text-xl font-bold text-primary">Weitere Pflichtangaben</h2>
          <p className="mt-4 text-muted-foreground">Registereintrag, Vertretungsberechtigte, Umsatzsteuer-Identifikationsnummer und gegebenenfalls berufsrechtliche Angaben werden ergänzt, soweit sie für den Betreiber zutreffen. Die Angaben zur Teilnahme an Verbraucherstreitbeilegungsverfahren sind ebenfalls noch zu klären.</p>
        </section>
      </article>
    </SiteShell>
  );
}