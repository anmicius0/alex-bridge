import { PageShell } from '@components/layout/PageShell';
import { PageHeader } from '@components/layout/PageHeader';
import { RelatedContent } from '@components/govuk/RelatedContent';
const title = 'Datenschutzerklärung';
const description =
  'Wie wir mit Ihren Daten umgehen: kurz, ohne Tracking und ohne Kleingedrucktes.';
export const metadata = { title: `${title} - Alexander Bridge`, description };
export default function Page() {
  return (
    <PageShell
      width="two-thirds"
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
      sidebar={
        <RelatedContent
          title="Weitere Informationen"
          links={[
            { label: 'AGB', href: '/agb' },
            { label: 'Kurse', href: '/kurse' },
          ]}
        />
      }
    >
      <PageHeader title={title} description={description} />
      <div className="app-prose">
        <p>
          <strong>Stand: Oktober 2026.</strong>
        </p>
        <h2>1. Verantwortlicher</h2>
        <p>
          Alexander Smirnov
          <br />
          E-Mail: <a href="mailto:alexis-bridge@gmx.de">alexis-bridge@gmx.de</a>
        </p>
        <h2>2. Grundsätze dieser Website</h2>
        <p>Diese Website kommt ohne Tracking aus. Konkret bedeutet das:</p>
        <ul>
          <li>keine Analyse- oder Marketing-Tools,</li>
          <li>keine Cookies zu Tracking- oder Werbezwecken,</li>
          <li>kein Newsletter, keine Benutzerkonten,</li>
          <li>
            keine Zahlungsabwicklung auf der Website (Zahlung per Überweisung).
          </li>
        </ul>
        <h2>3. Hosting und Server-Logs</h2>
        <p>
          Diese Website wird bei der Vercel Inc., 340 S Lemon Ave #4133, Walnut,
          CA 91789, USA, gehostet (Auftragsverarbeitung). Beim Aufruf werden
          technisch bedingt Zugriffsdaten verarbeitet (z.&nbsp;B. IP-Adresse,
          Datum und Uhrzeit, aufgerufene Seite, Browser und Betriebssystem). Die
          Speicherung dient der Sicherheit und dem stabilen Betrieb und erfolgt
          auf Grundlage von Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;f DSGVO. Logdaten
          werden kurzfristig gelöscht, in der Regel innerhalb von 14&nbsp;Tagen.
          Da der Anbieter in den USA sitzt, kann eine Übermittlung in ein
          Drittland stattfinden; sie stützt sich auf den
          Angemessenheitsbeschluss zum EU-US Data Privacy Framework sowie den
          Auftragsverarbeitungsvertrag mit dem Anbieter.
        </p>
        <h2>4. Technisch notwendige Speicherung</h2>
        <p>
          Diese Website speichert keine Schriftgrößen-Einstellungen und setzt
          keine Cookies für Tracking- oder Werbezwecke.
        </p>
        <h2>5. Kontaktaufnahme</h2>
        <p>
          Wenn Sie uns per E-Mail schreiben, verarbeiten wir Ihre Angaben zur
          Bearbeitung der Anfrage (Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;b oder
          lit.&nbsp;f DSGVO). Die Daten löschen wir, sobald die Angelegenheit
          erledigt ist und keine gesetzlichen Aufbewahrungspflichten bestehen.
        </p>
        <p>
          Für die Anmeldung per WhatsApp gelten zusätzlich die Bedingungen und
          die Datenverarbeitung der WhatsApp Ireland Limited (Meta-Konzern);
          dabei können Daten auch in die USA übertragen werden. Auf die
          Datenverarbeitung durch WhatsApp haben wir keinen Einfluss — bitte
          beachten Sie deren Datenschutzerklärung.
        </p>
        <h2>6. Externe Links</h2>
        <p>
          Diese Website enthält Links zu externen Plattformen (z.&nbsp;B.
          Bridge-Servern oder Kartendiensten). Beim Anklicken verlassen Sie
          unser Angebot; es gelten dann die Erklärungen der jeweiligen Anbieter.
        </p>
        <h2>7. Ihre Rechte</h2>
        <p>Sie haben das Recht auf:</p>
        <ul>
          <li>Auskunft über gespeicherte Daten (Art.&nbsp;15 DSGVO),</li>
          <li>Berichtigung unrichtiger Daten (Art.&nbsp;16 DSGVO),</li>
          <li>
            Löschung und Einschränkung der Verarbeitung (Art.&nbsp;17, 18
            DSGVO),
          </li>
          <li>Datenübertragbarkeit (Art.&nbsp;20 DSGVO),</li>
          <li>
            Widerspruch gegen Verarbeitungen auf Grundlage berechtigter
            Interessen (Art.&nbsp;21 DSGVO),
          </li>
          <li>
            Widerruf erteilter Einwilligungen mit Wirkung für die Zukunft.
          </li>
        </ul>
        <p>
          Außerdem können Sie sich bei einer Aufsichtsbehörde beschweren, etwa
          beim Unabhängigen Landeszentrum für Datenschutz Schleswig-Holstein
          (ULD). Eine automatisierte Entscheidungsfindung oder Profilbildung
          findet nicht statt.
        </p>
      </div>
    </PageShell>
  );
}
