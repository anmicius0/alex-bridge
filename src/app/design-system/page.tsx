import { notFound } from 'next/navigation';
import { Suits } from '@components/content/Suits';
import { pageMetadata } from '@lib/seo';
import Link from 'next/link';
import { BackLink } from '@components/govuk/BackLink';
import { Breadcrumbs } from '@components/govuk/Breadcrumbs';
import { ContentsList } from '@components/govuk/ContentsList';
import { Details } from '@components/govuk/Details';
import { ErrorSummary } from '@components/govuk/ErrorSummary';
import { InsetText } from '@components/govuk/InsetText';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import { Panel } from '@components/govuk/Panel';
import { StartButton } from '@components/govuk/StartButton';
import { SummaryCard, SummaryList } from '@components/govuk/SummaryList';
import { Tag, type TagColour } from '@components/govuk/Tag';
import { WarningText } from '@components/govuk/WarningText';
import { PageShell } from '@components/layout/PageShell';
import { ActionLink } from '@components/govuk/ActionLink';
import { Pagination } from '@components/govuk/Pagination';
import { formatDate, formatDateList, formatTime } from '@lib/format';
import { contact, siteName } from '@lib/site';

export const metadata = pageMetadata({
  title: 'Design-System',
  description: 'Design-System',
  path: '/design-system',
  noindex: true,
});

const statusTags: [string, TagColour][] = [
  ['Nächster Termin', 'blue'],
  ['Richtig', 'green'],
  ['Falsch', 'red'],
  ['Vergangen', 'grey'],
];

export default function DesignSystemPage() {
  if (process.env.NODE_ENV === 'production') notFound();
  return (
    <PageShell
      width="two-thirds"
      title="Design-System"
      lead="Komponenten und Muster dieser Website."
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
    >
      <ContentsList
        label="Abschnitte des Design-Systems"
        items={[
          { label: 'Seitenvorlagen', href: '#page-templates-heading' },
          { label: 'Sprache und Formate', href: '#content-heading' },
          { label: 'Typografie', href: '#typography-heading' },
          { label: 'Schaltflächen', href: '#buttons-heading' },
          { label: 'Navigation', href: '#navigation-heading' },
          { label: 'Rückmeldung', href: '#feedback-heading' },
          { label: 'Daten', href: '#data-heading' },
          { label: 'Formulare', href: '#forms-heading' },
          { label: 'Interaktive Elemente', href: '#interactive-heading' },
        ]}
      />

      <NotificationBanner id="design-system-notice" title="Hinweis">
        <p className="govuk-body">
          Diese Website verwendet GOV.UK Frontend ohne britische
          Regierungskennzeichnung.
        </p>
      </NotificationBanner>

      <TemplatePatterns />

      <ContentSection />

      <TypographySection />

      <ButtonsSection />

      <NavigationSection />

      <FeedbackSection />

      <DataSection />

      <FormsSection />

      <InteractiveSection />
    </PageShell>
  );
}

function TemplatePatterns() {
  const templates = [
    {
      title: 'Startseite',
      routes: '/',
      description:
        'Für den Einstieg in das Angebot. Blauer Hero mit kurzem Nutzenversprechen, darunter aktuelle Meldung und redaktionelle Einstiegsinhalte.',
      structure: 'Header · Hero · Schnellzugriff · Meldung · Einstieg',
    },
    {
      title: 'Bereichsübersicht',
      routes: '/kurse · /holiday · /blog · /file · /quiz',
      description:
        'Für Sammlungen und Themenbereiche. Ein flächiges Titelband benennt den Bereich; darunter folgt die passende Liste oder Aufgabenübersicht.',
      structure: 'Breadcrumb · Titelband mit Einleitung · Inhaltsliste',
    },
    {
      title: 'Inhaltsseite',
      routes: '/blog/[slug] · /holiday/[slug] · /quiz/[slug]',
      description:
        'Für einen einzelnen Beitrag, eine Reise oder eine Quizfrage. Die Breadcrumb führt zum Bereich zurück. Längere Inhalte nutzen eine Lesespalte und bei Bedarf verwandte Links.',
      structure: 'Breadcrumb · Seitentitel · Lesespalte · verwandte Links',
    },
    {
      title: 'Kursdetail',
      routes: '/kurse/[kurs]',
      description:
        'Für ein konkretes Kursangebot mit wiederkehrenden Fakten, Themen, Terminen und Anmeldung. Die Fakten stehen früh auf der Seite; Themen und Terminvergleich folgen darunter.',
      structure:
        'Breadcrumb · Kurstitel · Kursdetails · Themen · Termine · Anmeldung',
    },
    {
      title: 'Aufgabenablauf',
      routes: 'Quizantworten und Formulare',
      description:
        'Für eine einzelne Eingabe oder Entscheidung. Eine klare Frage, passende Formularfelder und eine sichtbare Rückmeldung nach dem Absenden.',
      structure:
        'Zurück-Link · Frage · Eingabe · Weiter · Ergebnis oder Fehler',
    },
    {
      title: 'Informationsseite',
      routes: '/datenschutz · /agb',
      description:
        'Für längere, überwiegend statische Informationen. Der Inhalt bleibt in der GOV.UK-Lesespalte; Überschriften beginnen unter dem Seitentitel auf Ebene zwei.',
      structure: 'Breadcrumb · Seitentitel · strukturierter Fließtext',
    },
    {
      title: 'Fehler- und Leerzustand',
      routes: '404 · unerwarteter Fehler · leere Listen',
      description:
        'Für fehlende Seiten, technische Probleme oder Bereiche ohne Einträge. Ursache kurz erklären und einen konkreten Weg zurück anbieten.',
      structure: 'Seitentitel · Erklärung · nächste sinnvolle Aktion',
    },
  ];

  return (
    <section aria-labelledby="page-templates-heading">
      <h2 className="govuk-heading-l" id="page-templates-heading">
        Seitentemplates und wann sie passen
      </h2>
      <p className="govuk-body">
        Die Vorlage richtet sich nach dem Zweck der Seite. Die Navigation und
        der GOV.UK-Raster bleiben gleich; Titelbereich, Inhaltsaufbau und
        ergänzende Links ändern sich passend zur Aufgabe.
      </p>
      <dl className="govuk-summary-list">
        {templates.map((template) => (
          <div className="govuk-summary-list__row" key={template.title}>
            <dt className="govuk-summary-list__key">
              <span className="govuk-heading-s govuk-!-margin-bottom-1">
                {template.title}
              </span>
              <span className="govuk-body-s govuk-!-margin-bottom-0">
                {template.routes}
              </span>
            </dt>
            <dd className="govuk-summary-list__value">
              <p className="govuk-body">{template.description}</p>
              <p className="govuk-body-s govuk-!-margin-bottom-0">
                <strong>Aufbau:</strong> {template.structure}
              </p>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Rules({ items }: { items: string[] }) {
  return (
    <ul className="govuk-list govuk-list--bullet">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ContentSection() {
  return (
    <section aria-labelledby="content-heading">
      <h2 className="govuk-heading-l" id="content-heading">
        Sprache und Formate
      </h2>
      <SummaryList
        rows={[
          { key: 'Anrede', value: 'Immer „Sie“' },
          { key: 'Seitentitel', value: `Seitentitel – ${siteName}` },
          { key: 'Datum', value: formatDate('2026-10-07') },
          { key: 'Einzeltermin', value: formatDate('2026-10-07', 'full') },
          {
            key: 'Mehrere Termine',
            value: formatDateList(['2026-10-07', '2026-10-14', '2026-10-21']),
          },
          { key: 'Uhrzeit', value: formatTime('09:30', '10:00') },
          { key: 'Preis', value: '15\u00a0€ pro Termin' },
          { key: 'E-Mail', value: contact.email },
          { key: 'WhatsApp', value: contact.whatsappLabel },
          {
            key: 'Download',
            value: 'Titel des Dokuments, darunter PDF, 998 KB',
          },
        ]}
      />
    </section>
  );
}

function TypographySection() {
  return (
    <section aria-labelledby="typography-heading">
      <h2 className="govuk-heading-l" id="typography-heading">
        Typografie
      </h2>
      <span className="govuk-caption-xl">Kapiteltitel</span>
      <p className="govuk-heading-xl">Überschrift XL</p>
      <h2 className="govuk-heading-l">Überschrift L</h2>
      <h3 className="govuk-heading-m">Überschrift M</h3>
      <h4 className="govuk-heading-s">Überschrift S</h4>
      <p className="govuk-body-l">Einleitungstext im großen Schriftgrad.</p>
      <p className="govuk-body-m">Mittlerer Fließtext im GOV.UK-Stil.</p>
      <p className="govuk-body-s">Kleiner Fließtext für ergänzende Angaben.</p>
      <p className="govuk-body">
        Ein{' '}
        <Link className="govuk-link" href="/kurse">
          Link zu den Kursen
        </Link>{' '}
        im Fließtext.
      </p>
      <ul className="govuk-list govuk-list--bullet">
        <li>Aufzählungspunkt</li>
        <li>Ein weiterer Punkt</li>
      </ul>
      <ol className="govuk-list govuk-list--number">
        <li>Erster Schritt</li>
        <li>Zweiter Schritt</li>
      </ol>
    </section>
  );
}

function ButtonsSection() {
  return (
    <section aria-labelledby="buttons-heading">
      <h2 className="govuk-heading-l" id="buttons-heading">
        Schaltflächen
      </h2>
      <Rules
        items={[
          'Eine grüne Hauptaktion pro Seite, beschriftet mit einem Verb',
          'Sekundär nur für eine Nebenaktion direkt daneben',
          'Warnend nur für Löschen und andere endgültige Schritte',
          'Startschaltfläche nur für den Beginn der Anmeldung',
        ]}
      />
      <div className="govuk-button-group">
        <button
          className="govuk-button"
          data-module="govuk-button"
          type="button"
        >
          Primäre Aktion
        </button>
        <button
          className="govuk-button govuk-button--secondary"
          data-module="govuk-button"
          type="button"
        >
          Sekundäre Aktion
        </button>
        <button
          className="govuk-button govuk-button--warning"
          data-module="govuk-button"
          type="button"
        >
          Warnende Aktion
        </button>
      </div>
      <StartButton href="/kurse" label="Kurse entdecken" />
    </section>
  );
}

function NavigationSection() {
  return (
    <section aria-labelledby="navigation-heading">
      <h2 className="govuk-heading-l" id="navigation-heading">
        Navigation
      </h2>
      <Breadcrumbs
        items={[
          { label: 'Startseite', href: '/' },
          { label: 'Kurse', href: '/kurse' },
        ]}
      />
      <BackLink href="/kurse" />
      <ActionLink href="/kurse" large>
        Kurse entdecken
      </ActionLink>
      <h3 className="govuk-heading-m govuk-!-margin-top-6">
        Inhaltsverzeichnis
      </h3>
      <ContentsList
        title="Inhalt"
        label="Beispiel: Teile dieser Anleitung"
        items={[
          { label: 'Überblick' },
          { label: 'Anmeldung', href: '#navigation-heading' },
          { label: 'Kosten', href: '#navigation-heading' },
          { label: 'Hilfe und Beratung', href: '#navigation-heading' },
        ]}
      />
      <Pagination
        previous={{ href: '/kurse', label: 'Kurse' }}
        next={{ href: '/blog', label: 'Blog' }}
      />
    </section>
  );
}

function FeedbackSection() {
  return (
    <section aria-labelledby="feedback-heading">
      <h2 className="govuk-heading-l" id="feedback-heading">
        Hinweise und Rückmeldungen
      </h2>
      <Rules
        items={[
          'Banner: Neuigkeit oder Ergebnis einer Aktion, höchstens eines pro Seite',
          'Panel: nur auf einer eigenen Bestätigungsseite',
          'Hervorgehobener Text: sparsam, für Zitate und Beispiele',
          'Warnung: nur bei ernsten Folgen',
          'Ausklappbarer Text: nur, was wenige Besucher brauchen',
          'Fehler: oben auf der Seite und am Feld, mit gleichem Wortlaut',
        ]}
      />
      <NotificationBanner
        id="design-system-success"
        title="Erfolg"
        variant="success"
      >
        <p className="govuk-body">Ihre Auswahl wurde gespeichert.</p>
      </NotificationBanner>
      <Panel headingLevel={3} title="Anmeldung abgeschlossen">
        Kursplatz bestätigt
      </Panel>
      <InsetText>
        <p className="govuk-body">
          Beispiel: Mit 12 Figurenpunkten eröffnen Sie <Suits text="1♥" />.
        </p>
      </InsetText>
      <WarningText>
        Ohne Anmeldung können Sie am Seminar nicht teilnehmen.
      </WarningText>
      <Details summary="Weitere Informationen anzeigen">
        <p className="govuk-body">Zusätzliche Informationen stehen hier.</p>
      </Details>
      <ErrorSummary
        errors={[
          {
            href: '#example-error',
            text: 'Geben Sie eine Telefonnummer ein',
          },
        ]}
      />
    </section>
  );
}

function DataSection() {
  return (
    <section aria-labelledby="data-heading">
      <h2 className="govuk-heading-l" id="data-heading">
        Strukturierte Daten
      </h2>
      <Rules
        items={[
          'Tabellen haben eine Beschriftung, Zeilenköpfe und keine leeren Zellen',
          'Preise und Zahlen stehen rechtsbündig',
          'Tags zeigen nur einen Status und sind nie anklickbar',
        ]}
      />
      <SummaryList
        rows={[
          {
            key: 'Schrift',
            value: 'New Transport, Helvetica, Arial, sans-serif',
          },
          { key: 'Fokusfarbe', value: '#ffdd00' },
          { key: 'Sprache', value: 'Deutsch' },
        ]}
      />
      <SummaryCard
        title="Bridge-Kurs"
        action={{ href: '/kurse', label: 'Kurs ansehen' }}
      >
        <SummaryList
          noBorder
          rows={[
            { key: 'Format', value: 'Online-Webinar' },
            { key: 'Termin', value: 'Mittwoch, 7. Oktober 2026, 17:00 Uhr' },
          ]}
        />
      </SummaryCard>
      <table className="govuk-table">
        <caption className="govuk-table__caption govuk-table__caption--m">
          Kurstermine
        </caption>
        <thead className="govuk-table__head">
          <tr className="govuk-table__row">
            <th className="govuk-table__header" scope="col">
              Datum
            </th>
            <th className="govuk-table__header" scope="col">
              Thema
            </th>
            <th
              className="govuk-table__header govuk-table__header--numeric"
              scope="col"
            >
              Preis
            </th>
          </tr>
        </thead>
        <tbody className="govuk-table__body">
          <tr className="govuk-table__row">
            <th className="govuk-table__header" scope="row">
              Mittwoch, 7. Oktober
            </th>
            <td className="govuk-table__cell">Blattbewertung</td>
            <td className="govuk-table__cell govuk-table__cell--numeric">
              15&nbsp;€
            </td>
          </tr>
          <tr className="govuk-table__row">
            <th className="govuk-table__header" scope="row">
              Sonntag, 1. November
            </th>
            <td className="govuk-table__cell">Sans-Atout</td>
            <td className="govuk-table__cell govuk-table__cell--numeric">
              32&nbsp;€
            </td>
          </tr>
        </tbody>
      </table>
      <ul className="govuk-task-list">
        <li className="govuk-task-list__item govuk-task-list__item--with-link">
          <div className="govuk-task-list__name-and-hint">
            <Link
              className="govuk-link govuk-task-list__link"
              href="/quiz"
              aria-describedby="example-task-status"
            >
              Quizfrage bearbeiten
            </Link>
            <div className="govuk-task-list__hint">Tägliche Übung</div>
          </div>
          <div className="govuk-task-list__status" id="example-task-status">
            <Tag colour="blue">Verfügbar</Tag>
          </div>
        </li>
      </ul>
      <p className="govuk-body">
        {statusTags.map(([label, colour]) => (
          <Tag key={label} colour={colour} className="govuk-!-margin-right-1">
            {label}
          </Tag>
        ))}
      </p>
    </section>
  );
}

function FormsSection() {
  return (
    <section aria-labelledby="forms-heading">
      <h2 className="govuk-heading-l" id="forms-heading">
        Formularfelder
      </h2>
      <Rules
        items={[
          'Jedes Feld hat eine sichtbare Beschriftung, keinen Platzhalter',
          'Optionsfelder für wenige Möglichkeiten, Auswahllisten nur für lange Listen',
          'Freiwillige Felder tragen den Zusatz „(optional)“',
          'Geprüft wird erst beim Absenden',
        ]}
      />
      <div className="govuk-form-group">
        <label className="govuk-label" htmlFor="example-email">
          E-Mail-Adresse
        </label>
        <input
          className="govuk-input"
          id="example-email"
          name="email"
          type="email"
          autoComplete="email"
        />
      </div>
      <div className="govuk-form-group">
        <label className="govuk-label" htmlFor="example-message">
          Nachricht
        </label>
        <textarea
          className="govuk-textarea"
          id="example-message"
          name="message"
          rows={3}
        />
      </div>
      <div className="govuk-form-group">
        <label className="govuk-label" htmlFor="example-select">
          Kursformat
        </label>
        <select className="govuk-select" id="example-select" name="format">
          <option>Format auswählen</option>
          <option>Online</option>
          <option>Präsenz</option>
        </select>
      </div>
      <div className="govuk-form-group">
        <fieldset className="govuk-fieldset">
          <legend className="govuk-fieldset__legend govuk-fieldset__legend--m">
            Bevorzugte Lernform
          </legend>
          <div className="govuk-radios" data-module="govuk-radios">
            <div className="govuk-radios__item">
              <input
                className="govuk-radios__input"
                id="format-online"
                name="format-choice"
                type="radio"
                value="online"
              />
              <label
                className="govuk-label govuk-radios__label"
                htmlFor="format-online"
              >
                Online
              </label>
            </div>
            <div className="govuk-radios__item">
              <input
                className="govuk-radios__input"
                id="format-person"
                name="format-choice"
                type="radio"
                value="person"
              />
              <label
                className="govuk-label govuk-radios__label"
                htmlFor="format-person"
              >
                Vor Ort
              </label>
            </div>
          </div>
        </fieldset>
      </div>
      <div className="govuk-form-group">
        <fieldset className="govuk-fieldset">
          <legend className="govuk-fieldset__legend govuk-fieldset__legend--m">
            Interessen
          </legend>
          <div className="govuk-checkboxes" data-module="govuk-checkboxes">
            <div className="govuk-checkboxes__item">
              <input
                className="govuk-checkboxes__input"
                id="interest-play"
                name="interest"
                type="checkbox"
                value="play"
              />
              <label
                className="govuk-label govuk-checkboxes__label"
                htmlFor="interest-play"
              >
                Spieltechnik
              </label>
            </div>
          </div>
        </fieldset>
      </div>
      <div className="govuk-form-group govuk-form-group--error">
        <label className="govuk-label" htmlFor="example-error">
          Telefonnummer
        </label>
        <p className="govuk-error-message" id="example-error-message">
          <span className="govuk-visually-hidden">Fehler:</span> Geben Sie eine
          Telefonnummer ein
        </p>
        <input
          className="govuk-input govuk-input--error"
          id="example-error"
          name="phone"
          type="tel"
          autoComplete="tel"
          aria-describedby="example-error-message"
        />
      </div>
    </section>
  );
}

function InteractiveSection() {
  return (
    <section aria-labelledby="interactive-heading">
      <h2 className="govuk-heading-l" id="interactive-heading">
        Interaktive Komponenten
      </h2>
      <div
        className="govuk-accordion"
        data-module="govuk-accordion"
        id="design-system-accordion"
      >
        <div className="govuk-accordion__section">
          <div className="govuk-accordion__section-header">
            <h3 className="govuk-accordion__section-heading">
              <span
                className="govuk-accordion__section-button"
                id="accordion-heading-1"
              >
                Erster Abschnitt
              </span>
            </h3>
          </div>
          <div
            id="accordion-content-1"
            className="govuk-accordion__section-content"
          >
            <p className="govuk-body">Inhalt des ersten Abschnitts.</p>
          </div>
        </div>
        <div className="govuk-accordion__section">
          <div className="govuk-accordion__section-header">
            <h3 className="govuk-accordion__section-heading">
              <span
                className="govuk-accordion__section-button"
                id="accordion-heading-2"
              >
                Zweiter Abschnitt
              </span>
            </h3>
          </div>
          <div
            id="accordion-content-2"
            className="govuk-accordion__section-content"
          >
            <p className="govuk-body">Inhalt des zweiten Abschnitts.</p>
          </div>
        </div>
      </div>
      <div
        className="govuk-tabs"
        data-module="govuk-tabs"
        id="design-system-tabs"
      >
        <h2 className="govuk-tabs__title">Inhalt</h2>
        <ul className="govuk-tabs__list">
          <li className="govuk-tabs__list-item govuk-tabs__list-item--selected">
            <Link className="govuk-tabs__tab" href="#tab-one">
              Übersicht
            </Link>
          </li>
          <li className="govuk-tabs__list-item">
            <Link className="govuk-tabs__tab" href="#tab-two">
              Details
            </Link>
          </li>
        </ul>
        <div className="govuk-tabs__panel" id="tab-one">
          <h3 className="govuk-heading-m">Übersicht</h3>
          <p className="govuk-body">Erster Tab-Inhalt.</p>
        </div>
        <div
          className="govuk-tabs__panel govuk-tabs__panel--hidden"
          id="tab-two"
        >
          <h3 className="govuk-heading-m">Details</h3>
          <p className="govuk-body">Zweiter Tab-Inhalt.</p>
        </div>
      </div>
    </section>
  );
}
