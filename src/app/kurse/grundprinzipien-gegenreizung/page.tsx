import { CoursePage } from '@components/content/CoursePage';
import { CourseSchedule } from '@components/content/CourseSections';
const facts = [
  { term: 'Format', value: 'Online-Webinar' },
  {
    term: 'Termine',
    value:
      'Montags, jeweils 11:15 – 12:15 Uhr:<br>12.10. · 19.10. · 26.10. · 02.11.2026',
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
      'Bevorzugt per WhatsApp: <a href="https://wa.me/491794880345?text=Hallo%20Alexander%2C%20ich%20m%C3%B6chte%20mich%20f%C3%BCr%20die%20Themenreihe%20Gegenreizung%20anmelden.">0179/4880345</a> oder per E-Mail an <a href="mailto:alexis-bridge@gmx.de">alexis-bridge@gmx.de</a>',
  },
  {
    term: 'Hinweis',
    value: 'Am Montag, dem 05.10., findet kein Unterricht statt.',
  },
];
export const metadata = {
  title: 'Grundprinzipien in der Gegenreizung - Alexander Bridge',
  description:
    'Online-Webinare mit Alexander Smirnov — vier Termine zur Gegenreizung: 12.10., 19.10., 26.10. und 02.11.2026, jeweils 11:15 – 12:15 Uhr.',
};
export default function Page() {
  return (
    <CoursePage
      title="Grundprinzipien in der Gegenreizung"
      description="Online-Webinare mit Alexander Smirnov — die wichtigsten Prinzipien der Gegenreizung, kompakt in vier Terminen."
      facts={facts}
      currentHref="/kurse/grundprinzipien-gegenreizung"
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
        weekday="Montag"
        items={[
          {
            date: '12.10.',
            topic:
              'Gegenreizung auf 1- und 2-Stufe; Besonderheiten beim Antworten auf die Gegenreizung inklusive Überruf.',
          },
          {
            date: '19.10.',
            topic:
              'Unterschiede zwischen Informationskontra, Negativkontra und Responsivkontra.',
          },
          {
            date: '26.10.',
            topic: 'Wettbewerbsreizung, wenn alle Parteien reizen!',
          },
          {
            date: '02.11.',
            topic:
              'Sperransagen in der Gegenreizung und was man dagegen tun kann.',
          },
        ]}
      />
      <div className="govuk-button-group govuk-!-margin-bottom-6">
        <a
          href="https://wa.me/491794880345?text=Hallo%20Alexander%2C%20ich%20m%C3%B6chte%20mich%20f%C3%BCr%20die%20Themenreihe%20Gegenreizung%20anmelden."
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
