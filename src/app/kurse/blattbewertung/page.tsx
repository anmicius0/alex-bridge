import { pageMetadata } from '@lib/seo';
import { CoursePage } from '@components/content/CoursePage';
import { BridgeBaseLink } from '@components/content/CourseFacts';
import { bankTransfer } from '@lib/site';
import {
  CourseSchedule,
  CourseSection,
} from '@components/content/CourseSections';
const facts = [
  { term: 'Format', value: 'Online-Webinar' },
  {
    term: 'Termine',
    value: 'Mittwochs, 17:00 bis 18:00 Uhr: 7., 14., 21. und 28. Oktober 2026',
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
    value: '15\u00a0€ pro Einzeltermin oder 50\u00a0€ für das 4er-Paket.',
  },
  {
    term: 'Zahlung',
    value: bankTransfer,
  },
];
export const metadata = pageMetadata({
  title: 'Die Blattbewertung',
  description:
    'Online-Webinare mit Alexander Smirnov: Hände realistisch, präzise und partnerschaftlich bewerten. 7., 14., 21. und 28. Oktober 2026, jeweils 17:00 bis 18:00 Uhr.',
  path: '/kurse/blattbewertung',
});
export default function Page() {
  return (
    <CoursePage
      title="Die Blattbewertung"
      description="Wie Sie Ihre Hände richtig einschätzen — und bessere Entscheidungen treffen."
      facts={facts}
      currentHref="/kurse/blattbewertung"
      registration="die Webinarreihe Blattbewertung"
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
        items={[
          { date: '2026-10-07', topic: 'Teil I — bereits stattgefunden.' },
          {
            date: '2026-10-14',
            topic:
              'Teil II — Blattbewertung nach Stichen: starke und schwache Eröffnungen und die Weiterreizung.',
          },
          {
            date: '2026-10-21',
            topic:
              'Teil III — Moderne Hand-Evaluation: Losing Trick Count, Cover Cards, Handstruktur.',
          },
          { date: '2026-10-28', topic: 'Teil IV — Praktische Übungen.' },
        ]}
      />
    </CoursePage>
  );
}
