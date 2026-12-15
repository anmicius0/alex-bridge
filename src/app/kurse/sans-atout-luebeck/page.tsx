import { pageMetadata } from '@lib/seo';
import { CoursePage } from '@components/content/CoursePage';

import { CourseSection } from '@components/content/CourseSections';
const facts = [
  { term: 'Format', value: 'Präsenz-Seminar' },
  { term: 'Termin', value: 'Sonntag, 1. November 2026, 12:00 bis 16:00 Uhr' },
  { term: 'Ort', value: 'Kronsforder Allee 73D — Gemeinschaftsraum, Lübeck' },
  {
    term: 'Kosten',
    value:
      '32\u00a0€ pro Teilnehmer (schriftliche Unterlagen inklusive; weitere Mappen 10\u00a0€)',
  },
];
export const metadata = pageMetadata({
  title: 'Keine Angst vor Sans-Atout',
  description:
    'Bridge-Seminar mit Alexander Smirnov in Lübeck: Alleinspieltechnik in Sans-Atout-Kontrakten. Sonntag, 1. November 2026, 12:00 bis 16:00 Uhr.',
  path: '/kurse/sans-atout-luebeck',
});
export default function Page() {
  return (
    <CoursePage
      title="Keine Angst vor Sans-Atout"
      description="Alleinspieltechnik in Sans-Atout-Kontrakten — Bridge-Seminar mit Alexander Smirnov in Lübeck."
      facts={facts}
      currentHref="/kurse/sans-atout-luebeck"
      registration="das Seminar Keine Angst vor Sans-Atout in Lübeck"
    >
      <section className="govuk-!-margin-bottom-6 app-prose">
        <h2 className="govuk-heading-m">Worum es geht</h2>
        <p>
          In diesem Seminar widmen wir uns einer der wichtigsten Fragen im
          Alleinspiel: Wer ist der gefährliche Gegner — und wie spiele ich
          korrekt dagegen an? Wir analysieren typische Spielsituationen, üben
          das richtige Timing und lernen, wie man gefährliche Gegner
          neutralisiert, ohne unnötige Risiken einzugehen.
        </p>
        <p>
          Stiche zählen – Timing verstehen – Sicherheit gewinnen: Das
          Alleinspiel in Sans Atout verlangt präzises Denken, gutes Timing und
          eine klare Strategie. Wir zeigen, wie man typische Probleme erkennt,
          die richtigen Prioritäten setzt und den Spielplan sicher ausführt.
        </p>
      </section>
      <CourseSection
        title="Inhalte"
        items={[
          'Stiche zählen: die Grundlage jedes SA-Spielplans',
          'Ducken als Technik: Tempo kontrollieren, Gegner aus dem Spiel halten',
          'Blanco Coup und Entblockieren: kleine Feinheiten mit großer Wirkung',
          'Die 7er-Regel und ihre Ausnahmen',
          'Schnitt: Impass und Expass — Chancen richtig einschätzen',
          'EVI-Regel: Entscheidungshilfe im kritischen Moment',
          'Abwurfzwang: der einfache Squeeze im praktischen Einsatz',
        ]}
      />
      <section className="govuk-!-margin-bottom-6 app-prose">
        <h2 className="govuk-heading-m">Gut zu wissen</h2>
        <ul>
          <li>
            Dieses Seminar ist auch ohne Teilnahme Ihres festen Partners sehr
            empfehlenswert!
          </li>
          <li>
            Parken: gebührenpflichtig auf dem Sana-Parkplatz — gerne schicken
            wir Ihnen eine Wegbeschreibung zu.
          </li>
        </ul>
      </section>
    </CoursePage>
  );
}
