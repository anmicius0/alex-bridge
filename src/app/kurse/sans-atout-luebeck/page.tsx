import { CoursePage } from '@components/content/CoursePage';
import { CourseSection } from '@components/content/CourseSections';
const facts = [
  { term: 'Format', value: 'Präsenz-Seminar' },
  { term: 'Termin', value: 'Sonntag, 01. November 2026 · 12:00 – 16:00 Uhr' },
  { term: 'Ort', value: 'Kronsforder Allee 73D — Gemeinschaftsraum, Lübeck' },
  {
    term: 'Kosten',
    value:
      '32&nbsp;€ pro Teilnehmer (schriftliche Unterlagen inklusive; weitere Mappen 10&nbsp;€)',
  },
  {
    term: 'Anmeldung',
    value:
      'Bevorzugt per WhatsApp: <a href="https://wa.me/491794880345?text=Hallo%20Alexander%2C%20ich%20m%C3%B6chte%20mich%20f%C3%BCr%20das%20Seminar%20Keine%20Angst%20vor%20Sans-Atout%20in%20L%C3%BCbeck%20anmelden.">0179/4880345</a> oder per E-Mail an <a href="mailto:bridge.mit.alexander@gmx.de">bridge.mit.alexander@gmx.de</a>',
  },
];
export const metadata = {
  title: 'Keine Angst vor Sans-Atout - Alexander Bridge',
  description:
    'Bridge-Seminar mit Alexander Smirnov in Lübeck — Alleinspieltechnik in Sans-Atout-Kontrakten. Sonntag, 01. November 2026, 12:00 – 16:00 Uhr.',
};
export default function Page() {
  return (
    <CoursePage
      title="Keine Angst vor Sans-Atout"
      description="Alleinspieltechnik in Sans-Atout-Kontrakten — Bridge-Seminar mit Alexander Smirnov in Lübeck."
      facts={facts}
      currentHref="/kurse/sans-atout-luebeck"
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
      <div className="govuk-button-group govuk-!-margin-bottom-6">
        <a
          href="https://wa.me/491794880345?text=Hallo%20Alexander%2C%20ich%20m%C3%B6chte%20mich%20f%C3%BCr%20das%20Seminar%20Keine%20Angst%20vor%20Sans-Atout%20in%20L%C3%BCbeck%20anmelden."
          className="govuk-button"
          role="button"
          draggable={false}
          data-module="govuk-button"
        >
          Per WhatsApp anmelden
        </a>
        <a
          href="mailto:bridge.mit.alexander@gmx.de"
          className="govuk-button govuk-button--secondary"
          role="button"
          draggable={false}
          data-module="govuk-button"
        >
          Per E-Mail anmelden
        </a>
      </div>
    </CoursePage>
  );
}
