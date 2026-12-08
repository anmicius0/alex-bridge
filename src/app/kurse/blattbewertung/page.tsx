import { CoursePage } from '@components/content/CoursePage';
import {
  CourseSchedule,
  CourseSection,
} from '@components/content/CourseSections';
const facts = [
  { term: 'Format', value: 'Online-Webinar' },
  {
    term: 'Termine',
    value:
      'Mittwochs, jeweils 17:00 – 18:00 Uhr:<br>07.10. · 14.10. · 21.10. · 28.10.2026',
  },
  {
    term: 'Voraussetzung',
    value: 'BBO — <a href="https://www.bridgebase.com">www.bridgebase.com</a>',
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
      'Bevorzugt per WhatsApp: <a href="https://wa.me/491794880345?text=Hallo%20Alexander%2C%20ich%20m%C3%B6chte%20mich%20f%C3%BCr%20die%20Webinarreihe%20Blattbewertung%20anmelden.">0179/4880345</a> oder per E-Mail an <a href="mailto:alexis-bridge@gmx.de">alexis-bridge@gmx.de</a>',
  },
  {
    term: 'Hinweis',
    value:
      'Teil I (07.10.) hat bereits stattgefunden — der Einstieg ab Teil II ist möglich.',
  },
];
export const metadata = {
  title: 'Die Blattbewertung - Alexander Bridge',
  description:
    'Online-Webinare mit Alexander Smirnov Hände realistisch, präzise und partnerschaftlich bewerten. Mittwochs 07.10., 14.10., 21.10. und 28.10.2026, jeweils 17:00 – 18:00 Uhr.',
};
export default function Page() {
  return (
    <CoursePage
      title="Die Blattbewertung"
      description="Wie Sie Ihre Hände richtig einschätzen — und bessere Entscheidungen treffen."
      facts={facts}
      currentHref="/kurse/blattbewertung"
    >
      <section className="govuk-!-margin-bottom-6 app-prose">
        <h2 className="govuk-heading-m">Worum es geht</h2>
        <p>
          Die Blattbewertung ist der Schlüssel zu guten Bietentscheidungen. In
          dieser Webinarreihe lernen Sie, wie Sie Ihre Hände realistisch,
          präzise und partnerschaftlich bewerten — weit über die reine
          Punktzählung hinaus.
        </p>
      </section>
      <CourseSection
        title="Inhalte der Reihe"
        items={[
          'Klassische Punktbewertung: Stärken, Grenzen, typische Fehler',
          'Verteilungspunkte richtig anwenden',
          'Aufwertung und Abwertung: Wann ist ein 12-Punkte-Blatt stärker als 15 Punkte?',
          'Bedeutung von Fit, Länge und Kartenqualität',
          'Moderne Handbewertung: Losing Trick Count, Cover Cards, Handstruktur',
          'Praktische Beispielhände aus dem Turnieralltag',
          'Gemeinsame Analyse: Wie viele Stiche verspricht dieses Blatt wirklich?',
        ]}
      />
      <CourseSchedule
        weekday="Mittwoch"
        items={[
          { date: '07.10.', topic: 'Teil I — bereits stattgefunden.' },
          {
            date: '14.10.',
            topic:
              'Teil II — Blattbewertung nach Stichen: starke und schwache Eröffnungen und die Weiterreizung.',
          },
          {
            date: '21.10.',
            topic:
              'Teil III — Moderne Hand-Evaluation: Losing Trick Count, Cover Cards, Handstruktur.',
          },
          { date: '28.10.', topic: 'Teil IV — Praktische Übungen.' },
        ]}
      />
      <div className="govuk-button-group govuk-!-margin-bottom-6">
        <a
          href="https://wa.me/491794880345?text=Hallo%20Alexander%2C%20ich%20m%C3%B6chte%20mich%20f%C3%BCr%20die%20Webinarreihe%20Blattbewertung%20anmelden."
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
