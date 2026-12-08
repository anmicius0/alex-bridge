import { CoursePage } from '@components/content/CoursePage';
import { CourseSchedule } from '@components/content/CourseSections';
const facts = [
  { term: 'Format', value: 'Online-Webinar' },
  {
    term: 'Termine',
    value:
      'Mittwochs, jeweils 10:00 – 11:00 Uhr:<br>14.10. · 21.10. · 28.10. · 05.11.2026',
  },
  {
    term: 'Voraussetzung',
    value:
      'BBO — bequem von zu Hause: <a href="https://www.bridgebase.com">www.bridgebase.com</a>',
  },
  {
    term: 'Kosten',
    value: '15&nbsp;€ pro Einzeltermin oder 50&nbsp;€ für das 4er-Paket.',
  },
  {
    term: 'Zahlung',
    value:
      'Überweisung an Alexander Smirnov, IBAN: DE93 2307 0700 0425 7242 01',
  },
  {
    term: 'Anmeldung',
    value:
      'Bevorzugt per WhatsApp: <a href="https://wa.me/491794880345?text=Hallo%20Alexander%2C%20ich%20m%C3%B6chte%20mich%20f%C3%BCr%20die%20Webinarreihe%20Verbessern%20Sie%20Ihre%20Reizung%20anmelden.">0179/4880345</a> oder per E-Mail an <a href="mailto:alexis-bridge@gmx.de">alexis-bridge@gmx.de</a>',
  },
];
export const metadata = {
  title: 'Verbessern Sie Ihre Reizung - Alexander Bridge',
  description:
    'Online-Webinare mit Alexander Smirnov — wichtige Tipps für die ungestörte Reizung. Mittwochs 14.10., 21.10., 28.10. und 05.11.2026, jeweils 10:00 – 11:00 Uhr.',
};
export default function Page() {
  return (
    <CoursePage
      title="Verbessern Sie Ihre Reizung"
      description="Wichtige Tipps für die ungestörte Reizung — einfach erklärt, mit vielen anschaulichen Beispielen."
      facts={facts}
      currentHref="/kurse/ungestoerte-reizung"
    >
      <section className="govuk-!-margin-bottom-6 app-prose">
        <h2 className="govuk-heading-m">Worum es geht</h2>
        <p>
          Einfache Erklärungen, viele anschauliche Beispiele und Unterlagen mit
          zahlreichen Übungen warten auf euch. Es lohnt sich, sich Zeit zu
          nehmen!
        </p>
      </section>
      <CourseSchedule
        weekday="Mittwoch"
        items={[
          {
            date: '14.10.',
            topic:
              'Das zweite Gebot (Wiedergebot) des Eröffners; billige und teure Zweifärber.',
          },
          {
            date: '21.10.',
            topic:
              'Das zweite Gebot des Antwortenden; dritte und vierte Farbe forcing.',
          },
          {
            date: '28.10.',
            topic:
              'Forcing, einladend oder schwach — wie verstehe ich das Gebot meines Partners?',
          },
          {
            date: '05.11.',
            topic:
              'Stopperfrage — wann muss ich auf Stopper achten und wie kann ich sie in der Reizung zeigen?',
          },
        ]}
      />
      <div className="govuk-button-group govuk-!-margin-bottom-6">
        <a
          href="https://wa.me/491794880345?text=Hallo%20Alexander%2C%20ich%20m%C3%B6chte%20mich%20f%C3%BCr%20die%20Webinarreihe%20Verbessern%20Sie%20Ihre%20Reizung%20anmelden."
          className="govuk-button"
          role="button"
          draggable={false}
          data-module="govuk-button"
        >
          Per WhatsApp anmelden
        </a>
        <a
          href="mailto:alexis-bridge@gmx.de"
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
