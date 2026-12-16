import { formatTime } from '@lib/format';

export type CourseFormat = 'online' | 'in-person';
export type CourseDefinition = {
  id: string;
  /** `weekly` = fixed weekday, time and place; only the topic changes */
  kind?: 'weekly' | 'course';
  /** Short rhythm label, e.g. `Jeden Dienstag` */
  rhythm?: string;
  title: string;
  href?: string;
  description: string;
  formatType: CourseFormat;
  format: string;
  location?: string;
  time: string;
  cost: string;
};

export const courseDefinitions: CourseDefinition[] = [
  {
    id: 'blitzseminare',
    kind: 'weekly',
    rhythm: 'Jeden Dienstag',
    title: 'Bridge-Blitzseminare 2027',
    href: '/kurse/blitzseminare',
    description: 'Wissen to go: 30 Minuten, ein Thema, 100 % Fokus',
    formatType: 'online',
    format: 'Online-Webinar, Teilnahme über BBO',
    time: formatTime('09:30', '10:00'),
    cost: '10\u00a0€ pro Termin oder 35\u00a0€ für alle 4 Termine',
  },
  {
    id: 'wettbewerbsreizung',
    rhythm: 'Montags',
    title: 'Tipps für die Wettbewerbsreizung',
    href: '/kurse/wettbewerbsreizung',
    description: 'Weiterreizen, kontrieren oder passen: richtig entscheiden',
    formatType: 'online',
    format: 'Online-Webinar',
    time: formatTime('10:15', '11:05'),
    cost: '15\u00a0€ pro Termin oder 50\u00a0€ für alle 4 Termine',
  },
  {
    id: 'special-topics',
    rhythm: 'Samstags',
    title: 'Special Topics mit Alexander',
    href: '/kurse/special-topics',
    description: 'Ausgewählte Themen für ambitionierte Bridge-Spieler',
    formatType: 'online',
    format: 'Online-Webinar',
    time: formatTime('11:00', '13:00'),
    cost: '28\u00a0€ pro Termin oder 98\u00a0€ für alle 4 Termine',
  },
  {
    id: 'blattbewertung',
    title: 'Die Blattbewertung',
    href: '/kurse/blattbewertung',
    description: 'Hände realistisch und partnerschaftlich bewerten',
    formatType: 'online',
    format: 'Online-Webinar, Teilnahme über BBO',
    time: formatTime('17:00', '18:00'),
    cost: '15\u00a0€ pro Termin oder 50\u00a0€ für alle 4 Termine',
  },
  {
    id: 'grundprinzipien-gegenreizung',
    title: 'Grundprinzipien in der Gegenreizung',
    href: '/kurse/grundprinzipien-gegenreizung',
    description: 'Sicher in die Reizung der Gegenseite einsteigen',
    formatType: 'online',
    format: 'Online-Webinar',
    time: formatTime('11:15', '12:15'),
    cost: '15\u00a0€ pro Termin oder 50\u00a0€ für alle 4 Termine',
  },
  {
    id: 'sans-atout-luebeck',
    title: 'Keine Angst vor Sans-Atout',
    href: '/kurse/sans-atout-luebeck',
    description: 'Sans-Atout sicher und mit Plan spielen',
    formatType: 'in-person',
    format: 'Präsenz-Seminar, Gemeinschaftsraum, Lübeck',
    location: 'Kronsforder Allee 73D',
    time: formatTime('12:00', '16:00'),
    cost: '32\u00a0€ pro Teilnehmer, Unterlagen inklusive',
  },
  {
    id: 'ungestoerte-reizung',
    title: 'Verbessern Sie Ihre Reizung',
    href: '/kurse/ungestoerte-reizung',
    description: 'Reizungen verstehen und passende Antworten finden',
    formatType: 'online',
    format: 'Online-Webinar, Teilnahme über BBO',
    time: formatTime('10:00', '11:00'),
    cost: '15\u00a0€ pro Termin oder 50\u00a0€ für alle 4 Termine',
  },
];

export function getCourseByHref(href: string): CourseDefinition | undefined {
  return courseDefinitions.find((course) => course.href === href);
}
