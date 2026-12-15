import { pageMetadata } from '@lib/seo';
import { CoursePage } from '@components/content/CoursePage';
import { bankTransfer } from '@lib/site';
import { CourseSchedule } from '@components/content/CourseSections';
const facts = [
  { term: 'Format', value: 'Online-Webinar' },
  {
    term: 'Termine',
    value:
      'Montags, 11:15 bis 12:15 Uhr: 12., 19. und 26. Oktober und 2. November 2026',
  },
  {
    term: 'Kosten',
    value: '15\u00a0€ pro Einzeltermin oder 50\u00a0€ für das 4er-Paket.',
  },
  {
    term: 'Zahlung',
    value: bankTransfer,
  },
  {
    term: 'Hinweis',
    value: 'Am Montag, 5. Oktober, findet kein Unterricht statt.',
  },
];
export const metadata = pageMetadata({
  title: 'Grundprinzipien in der Gegenreizung',
  description:
    'Online-Webinare mit Alexander Smirnov: vier Termine zur Gegenreizung am 12., 19. und 26. Oktober und 2. November 2026, jeweils 11:15 bis 12:15 Uhr.',
  path: '/kurse/grundprinzipien-gegenreizung',
});
export default function Page() {
  return (
    <CoursePage
      title="Grundprinzipien in der Gegenreizung"
      description="Online-Webinare mit Alexander Smirnov — die wichtigsten Prinzipien der Gegenreizung, kompakt in vier Terminen."
      facts={facts}
      currentHref="/kurse/grundprinzipien-gegenreizung"
      registration="die Themenreihe Gegenreizung"
    >
      <section className="govuk-!-margin-bottom-6 app-prose">
        <h2 className="govuk-heading-m">Worum es geht</h2>
        <p>
          Die Gegenreizung entscheidet, ob wir den Gegner ungestört gewähren
          lassen oder selbst um den Kontrakt kämpfen. In dieser Themenreihe
          erarbeiten wir die Grundprinzipien: wann wir einsteigen, wie wir
          antworten — und wie wir uns wehren, wenn der Gegner uns den Weg
          versperrt.
        </p>
      </section>
      <CourseSchedule
        items={[
          {
            date: '2026-10-12',
            topic:
              'Gegenreizung auf 1- und 2-Stufe; Besonderheiten beim Antworten auf die Gegenreizung inklusive Überruf.',
          },
          {
            date: '2026-10-19',
            topic:
              'Unterschiede zwischen Informationskontra, Negativkontra und Responsivkontra.',
          },
          {
            date: '2026-10-26',
            topic: 'Wettbewerbsreizung, wenn alle Parteien reizen!',
          },
          {
            date: '2026-11-02',
            topic:
              'Sperransagen in der Gegenreizung und was man dagegen tun kann.',
          },
        ]}
      />
    </CoursePage>
  );
}
