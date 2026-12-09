import { CoursePage } from '@components/content/CoursePage';
import {
  CourseSchedule,
  RegistrationButtons,
} from '@components/content/CourseSections';

const facts = [
  { term: 'Format', value: 'Online-Webinar' },
  {
    term: 'Termine',
    value:
      'Jeden Samstag im Januar, 11:00 – 13:00 Uhr:<br>09.01. · 16.01. · 23.01. · 30.01.2027',
  },
  {
    term: 'Kosten',
    value:
      '28&nbsp;€ pro Einzeltermin oder 98&nbsp;€ für das Komplettpaket (4 Einheiten).',
  },
  {
    term: 'Anmeldung',
    value:
      'Bevorzugt per WhatsApp: <a href="https://wa.me/491794880345">0179/4880345</a> oder per E-Mail an <a href="mailto:alexis-bridge@gmx.de">alexis-bridge@gmx.de</a>',
  },
  { term: 'Hinweis', value: 'Alle Veranstaltungen finden online statt.' },
];

export const metadata = {
  title: 'Special Topics mit Alexander - Alexander Bridge',
  description:
    'Ausgewählte Themen für ambitionierte Bridge-Spieler: vier Online-Einheiten, samstags 09.01. bis 30.01.2027, jeweils 11:00 – 13:00 Uhr.',
};

export default function Page() {
  return (
    <CoursePage
      title="Special Topics mit Alexander"
      description="Ausgewählte Themen für ambitionierte Bridge-Spieler."
      facts={facts}
      currentHref="/kurse/special-topics"
    >
      <section className="govuk-!-margin-bottom-6 app-prose">
        <h2 className="govuk-heading-m">Worum es geht</h2>
        <p>
          Vier exklusive Einheiten im Januar 2027 — für alle, die ihr Spiel auf
          ein höheres Niveau bringen möchten.
        </p>
      </section>
      <CourseSchedule
        weekday="Samstag"
        items={[
          {
            date: '09.01.',
            topic:
              'Falsecarding — Täuschen und Entlarven. Wie kann man den Alleinspieler zu falschen Entscheidungen verleiten? Wann lohnt es sich, bewusst eine irreführende Karte zu spielen? Wie erkennt man die Täuschungsmanöver der Gegner?',
          },
          {
            date: '16.01.',
            topic:
              'Die 10 spektakulärsten Coups im Bridge. Faszinierende Spielzüge und raffinierte Techniken, die selbst erfahrene Spieler überraschen: Bath Coup, Coup en passant, Trump Coup, Scissors Coup, Deschapelles Coup und weitere spektakuläre Coups.',
          },
          {
            date: '23.01.',
            topic:
              'Experten gegen Clubspieler — Was machen die Experten anders? Welche Denkprozesse, Strategien und technischen Feinheiten unterscheiden Experten von guten Clubspielern? Wir analysieren typische Spielsituationen und entdecken, worauf es auf höchstem Niveau ankommt.',
          },
          {
            date: '30.01.',
            topic:
              'Bridge ohne Autopilot — Bessere Entscheidungen treffen. Wie vermeidet man automatische Entscheidungen und typische Denkfehler? Wie lernt man, Spielsituationen kritisch zu hinterfragen und alternative Möglichkeiten zu erkennen?',
          },
        ]}
      />
      <RegistrationButtons course="Special Topics" />
    </CoursePage>
  );
}
