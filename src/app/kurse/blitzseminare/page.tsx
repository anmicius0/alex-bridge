import { CoursePage } from '@components/content/CoursePage';
import {
  CourseSchedule,
  CourseSection,
  RegistrationButtons,
} from '@components/content/CourseSections';

const facts = [
  { term: 'Format', value: 'Online-Webinar über BBO' },
  {
    term: 'Termine',
    value:
      'Jeden Dienstag, 9:30 – 10:00 Uhr:<br>05.01. · 12.01. · 19.01. · 26.01.2027',
  },
  {
    term: 'Voraussetzung',
    value:
      'BBO — bequem von zu Hause auf <a href="https://www.bridgebase.com">www.bridgebase.com</a>',
  },
  {
    term: 'Kosten',
    value:
      '10&nbsp;€ pro Einzeltermin (Pay per Class) oder 35&nbsp;€ für das 4er-Paket.',
  },
  {
    term: 'Anmeldung und Bezahlung',
    value:
      'Überweisung an Alexander Smirnov, IBAN: DE93 2307 0700 0425 7242 01<br>Anmeldung bevorzugt per WhatsApp: <a href="https://wa.me/491794880345">0179/4880345</a> oder per E-Mail an <a href="mailto:alexis-bridge@gmx.de">alexis-bridge@gmx.de</a>',
  },
];

export const metadata = {
  title: 'Bridge-Blitzseminare 2027 - Alexander Bridge',
  description:
    'Wissen to go: Jeden Dienstag von 9:30 bis 10:00 Uhr online über BBO. Themenreihe Ausspiele & Markierungen im Gegenspiel, 05.01. bis 26.01.2027.',
};

export default function Page() {
  return (
    <CoursePage
      title="Bridge-Blitzseminare 2027"
      description="Wissen to go: kurz, prägnant, wirkungsvoll — online über BBO."
      facts={facts}
      currentHref="/kurse/blitzseminare"
    >
      <section className="govuk-!-margin-bottom-6 app-prose">
        <h2 className="govuk-heading-m">Worum es geht</h2>
        <p>
          In nur 30 Minuten beleuchten wir jeweils ein einzelnes Thema und
          konzentrieren uns auf das Wesentliche. Keine langen Exkurse, sondern
          konkrete Tipps, typische Spielsituationen und sofort anwendbares
          Wissen für Ihren nächsten Bridgeabend.
        </p>
        <p>
          30 Minuten – 1 Thema – 100&nbsp;% Fokus. Ideal für alle, die
          regelmäßig neue Impulse erhalten und ihr Bridgespiel Schritt für
          Schritt verbessern möchten.
        </p>
      </section>
      <CourseSection
        title="Themenreihe: Ausspiele & Markierungen im Gegenspiel"
        items={[
          'Ausspiele: Standardregeln und ihre Ausnahmen',
          'Positiv- und Negativmarkierung und die richtige Reaktion in dritter Hand',
          'Lavinthal-Signale in den wichtigsten Anwendungssituationen',
          'Längenmarkierung und Techniken, die gegnerische Kommunikation zu zerstören',
        ]}
      />
      <CourseSchedule
        weekday="Dienstag"
        items={[
          {
            date: '05.01.',
            topic:
              'Ausspiele: Standardregeln und ihre Ausnahmen — Wann sollte man Partners Farbe nicht ausspielen? Wann lohnt sich ein Trumpfausspiel?',
          },
          {
            date: '12.01.',
            topic:
              'Positiv- und Negativmarkierung sowie die richtige Reaktion in dritter Hand.',
          },
          {
            date: '19.01.',
            topic:
              'Lavinthal-Signale: Die vier wichtigsten Anwendungssituationen — einschließlich Lavinthal beim Bedienen der Trumpffarbe.',
          },
          {
            date: '26.01.',
            topic:
              'Längenmarkierung im Gegenspiel sowie die Techniken, die gegnerische Kommunikation zu zerstören und den Alleinspieler vom Tisch abzuschneiden.',
          },
        ]}
      />
      <RegistrationButtons course="die Bridge-Blitzseminare" />
    </CoursePage>
  );
}
