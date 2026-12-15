import { pageMetadata } from '@lib/seo';
import { CoursePage } from '@components/content/CoursePage';
import { BridgeBaseLink } from '@components/content/CourseFacts';
import { bankTransfer } from '@lib/site';
import {
  CourseSchedule,
  CourseSection,
} from '@components/content/CourseSections';

const facts = [
  { term: 'Format', value: 'Online-Webinar über BBO' },
  {
    term: 'Termine',
    value: 'Dienstags, 9:30 bis 10:00 Uhr: 5., 12., 19. und 26. Januar 2027',
  },
  {
    term: 'Voraussetzung',
    value: (
      <>
        Teilnahme über <BridgeBaseLink />
      </>
    ),
  },
  {
    term: 'Kosten',
    value:
      '10\u00a0€ pro Einzeltermin (Pay per Class) oder 35\u00a0€ für das 4er-Paket.',
  },
  {
    term: 'Zahlung',
    value: bankTransfer,
  },
];

export const metadata = pageMetadata({
  title: 'Bridge-Blitzseminare 2027',
  description:
    'Wissen to go: dienstags von 9:30 bis 10:00 Uhr online über BBO. Themenreihe Ausspiele und Markierungen im Gegenspiel, 5. bis 26. Januar 2027.',
  path: '/kurse/blitzseminare',
});

export default function Page() {
  return (
    <CoursePage
      title="Bridge-Blitzseminare 2027"
      description="Wissen to go: kurz, prägnant, wirkungsvoll — online über BBO."
      facts={facts}
      currentHref="/kurse/blitzseminare"
      registration="die Bridge-Blitzseminare"
      sessionSignup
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
        title="Themenreihe: Ausspiele und Markierungen im Gegenspiel"
        items={[
          'Ausspiele: Standardregeln und ihre Ausnahmen',
          'Positiv- und Negativmarkierung und die richtige Reaktion in dritter Hand',
          'Lavinthal-Signale in den wichtigsten Anwendungssituationen',
          'Längenmarkierung und Techniken, die gegnerische Kommunikation zu zerstören',
        ]}
      />
      <CourseSchedule
        items={[
          {
            date: '2027-01-05',
            topic:
              'Ausspiele: Standardregeln und ihre Ausnahmen — Wann sollte man Partners Farbe nicht ausspielen? Wann lohnt sich ein Trumpfausspiel?',
          },
          {
            date: '2027-01-12',
            topic:
              'Positiv- und Negativmarkierung sowie die richtige Reaktion in dritter Hand.',
          },
          {
            date: '2027-01-19',
            topic:
              'Lavinthal-Signale: Die vier wichtigsten Anwendungssituationen — einschließlich Lavinthal beim Bedienen der Trumpffarbe.',
          },
          {
            date: '2027-01-26',
            topic:
              'Längenmarkierung im Gegenspiel sowie die Techniken, die gegnerische Kommunikation zu zerstören und den Alleinspieler vom Tisch abzuschneiden.',
          },
        ]}
      />
    </CoursePage>
  );
}
