import { pageMetadata } from '@lib/seo';
import { CoursePage } from '@components/content/CoursePage';
import { BridgeBaseLink } from '@components/content/CourseFacts';
import { bankTransfer } from '@lib/site';
import { CourseSchedule } from '@components/content/CourseSections';
const facts = [
  { term: 'Format', value: 'Online-Webinar' },
  {
    term: 'Termine',
    value: '10:00 bis 11:00 Uhr: 14., 21. und 28. Oktober und 5. November 2026',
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
  title: 'Verbessern Sie Ihre Reizung',
  description:
    'Online-Webinare mit Alexander Smirnov: wichtige Tipps für die ungestörte Reizung. 14., 21. und 28. Oktober und 5. November 2026, jeweils 10:00 bis 11:00 Uhr.',
  path: '/kurse/ungestoerte-reizung',
});
export default function Page() {
  return (
    <CoursePage
      title="Verbessern Sie Ihre Reizung"
      description="Wichtige Tipps für die ungestörte Reizung — einfach erklärt, mit vielen anschaulichen Beispielen."
      facts={facts}
      currentHref="/kurse/ungestoerte-reizung"
      registration="die Webinarreihe Verbessern Sie Ihre Reizung"
    >
      <section className="govuk-!-margin-bottom-6 app-prose">
        <h2 className="govuk-heading-m">Worum es geht</h2>
        <p>
          Einfache Erklärungen, viele anschauliche Beispiele und Unterlagen mit
          zahlreichen Übungen warten auf Sie. Es lohnt sich, sich Zeit zu
          nehmen!
        </p>
      </section>
      <CourseSchedule
        items={[
          {
            date: '2026-10-14',
            topic:
              'Das zweite Gebot (Wiedergebot) des Eröffners; billige und teure Zweifärber.',
          },
          {
            date: '2026-10-21',
            topic:
              'Das zweite Gebot des Antwortenden; dritte und vierte Farbe forcing.',
          },
          {
            date: '2026-10-28',
            topic:
              'Forcing, einladend oder schwach — wie verstehe ich das Gebot meines Partners?',
          },
          {
            date: '2026-11-05',
            topic:
              'Stopperfrage — wann muss ich auf Stopper achten und wie kann ich sie in der Reizung zeigen?',
          },
        ]}
      />
    </CoursePage>
  );
}
