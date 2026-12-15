import Image from 'next/image';
import Link from 'next/link';
import portraitImage from '@assets/alex/portrait.webp';
import { DateDisplay } from '@components/content/DateDisplay';
import { SummaryCard, SummaryList } from '@components/govuk/SummaryList';
import { ActionLink } from '@components/govuk/ActionLink';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import { Hero } from '@features/home/components/Hero';
import { getHolidayGroups, getSortedBlogPosts } from '@lib/collections';
import type { Metadata } from 'next';
import { siteName } from '@lib/site';
import { jsonLdString, personJsonLd, websiteJsonLd } from '@lib/seo';

const homeDescription =
  'Alexander Smirnov ist Ihr professioneller Bridge-Lehrer und Coach (Deutscher Meister). Buchen Sie Premium-Bridge-Kurse, Seminare und Reisen in Lübeck, Travemünde und online.';

export const metadata: Metadata = {
  title: { absolute: siteName },
  description: homeDescription,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    title: siteName,
    description: homeDescription,
    url: '/',
    siteName,
    locale: 'de_DE',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description: homeDescription,
  },
};

export default async function HomePage() {
  const [posts, { upcoming }] = await Promise.all([
    getSortedBlogPosts(),
    getHolidayGroups(),
  ]);
  const latestPost = posts[0];

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="govuk-main-wrapper govuk-!-padding-top-0"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString([personJsonLd(), websiteJsonLd()]),
        }}
      />
      <Hero />

      <section
        className="app-home-quick-links"
        aria-labelledby="quick-links-heading"
      >
        <div className="govuk-width-container">
          <h2 className="govuk-heading-l" id="quick-links-heading">
            Beliebt bei Bridge mit Alexander
          </h2>
          <ul className="govuk-grid-row app-home-quick-links__list">
            <li className="govuk-grid-column-one-third app-home-quick-links__item">
              <ActionLink href="/kurse" large>
                Kurse entdecken
              </ActionLink>
            </li>
            <li className="govuk-grid-column-one-third app-home-quick-links__item">
              <ActionLink href="/quiz" large>
                Bridge-Wissen üben
              </ActionLink>
            </li>
            <li className="govuk-grid-column-one-third app-home-quick-links__item">
              <ActionLink href="/holiday" large>
                Bridge-Reisen ansehen
              </ActionLink>
            </li>
            <li className="govuk-grid-column-one-third app-home-quick-links__item">
              <ActionLink href="/blog" large>
                Blog lesen
              </ActionLink>
            </li>
            <li className="govuk-grid-column-one-third app-home-quick-links__item">
              <ActionLink href="/file" large>
                Unterlagen herunterladen
              </ActionLink>
            </li>
            <li className="govuk-grid-column-one-third app-home-quick-links__item">
              <ActionLink href="/kurse/blitzseminare" large>
                Blitzseminare buchen
              </ActionLink>
            </li>
          </ul>
        </div>
      </section>

      {latestPost && (
        <div className="govuk-width-container">
          <div className="app-news-banner">
            <NotificationBanner id="news-banner-title" title="Neu im Blog">
              <p className="govuk-notification-banner__heading">
                <Link
                  className="govuk-notification-banner__link"
                  href={`/blog/${latestPost.id}`}
                >
                  {latestPost.data.title}
                </Link>
              </p>
            </NotificationBanner>
          </div>
        </div>
      )}

      <div className="govuk-width-container">
        <div className="govuk-grid-row app-border-top-blue app-profile">
          <section
            className="govuk-grid-column-two-thirds app-profile__text"
            aria-labelledby="about-heading"
          >
            <h2 className="govuk-heading-l" id="about-heading">
              Alexander Smirnov – Bridge aus Leidenschaft
            </h2>
            <p className="govuk-body-l">
              Mein Ziel ist es, Bridge verständlich, spannend und mit Freude zu
              vermitteln – vom ersten Kontakt mit den Karten bis zur
              strategischen Weiterentwicklung ambitionierter Spieler.
            </p>

            <h3 className="govuk-heading-m">Mein Angebot</h3>
            <SummaryList
              rows={[
                {
                  key: 'Unterricht',
                  value: 'Bridgeunterricht für alle Spielstufen',
                },
                {
                  key: 'Coaching',
                  value: 'Individuelles Training für ambitionierte Spieler',
                },
                {
                  key: 'Reisen',
                  value: 'Begleitete Bridge-Reisen mit Unterricht',
                },
                {
                  key: 'Standorte',
                  value: 'Lübeck, Travemünde, Timmendorfer Strand und online',
                },
              ]}
            />

            <h3 className="govuk-heading-m">Mein Weg zum Bridge</h3>
            <SummaryList
              rows={[
                {
                  key: 'Mit 5 Jahren',
                  value: 'Mein Vater bringt mir das Spiel bei.',
                },
                { key: 'Mit 9 Jahren', value: 'Mein erstes Clubturnier.' },
                {
                  key: 'Mit 17 Jahren',
                  value: 'Berufung in die Juniorennationalmannschaft.',
                },
                {
                  key: 'Seit 1997',
                  value: 'Mitglied im Lübecker Bridge-Club.',
                },
                {
                  key: 'Erfolge',
                  value:
                    'Deutsche Paarmeisterschaft 2025 und mehrere deutsche Meistertitel.',
                },
              ]}
            />

            <h3 className="govuk-heading-m">Unterricht seit meiner Jugend</h3>
            <SummaryList
              rows={[
                {
                  key: 'Mit 16 Jahren',
                  value:
                    'Start mit einer kleinen privaten Gruppe, daraus wurden Tagesseminare, Kurse und Workshops.',
                },
                { key: 'Seit 2004', value: 'Unterricht auch für Anfänger.' },
                {
                  key: 'Seit 2020',
                  value: 'Zusätzlich Online-Bridgeunterricht.',
                },
              ]}
            />

            <h3 className="govuk-heading-m">Online-Unterricht</h3>
            <p className="govuk-body">
              Moderne Technik mit persönlicher Betreuung. Beim
              Online-Unterricht:
            </p>
            <ul className="govuk-list govuk-list--bullet">
              <li>nehmen Sie von überall teil und sparen sich die Anfahrt</li>
              <li>
                analysieren wir Reizungen, Spielverläufe und einzelne Karten
                gemeinsam am Bildschirm
              </li>
              <li>
                spielen wir jederzeit Boards, stellen Spielsituationen nach und
                probieren verschiedene Lösungswege aus
              </li>
              <li>
                sehen alle Teilnehmer dieselben Karten, Reizverläufe und
                Spielzüge
              </li>
              <li>
                besprechen wir Ihre Fragen direkt und ausführlich an konkreten
                Spielsituationen
              </li>
            </ul>
          </section>
          <div className="govuk-grid-column-one-third app-profile__portrait">
            <Image
              src={portraitImage}
              alt="Porträt von Alexander Smirnov in dunklem Anzug"
              width={232}
              height={284}
              className="app-image govuk-!-margin-bottom-4"
            />
          </div>
        </div>

        <div className="govuk-grid-row app-border-top-blue">
          <section
            className="govuk-grid-column-two-thirds app-cards"
            aria-labelledby="hobby-heading"
          >
            <h2 className="govuk-heading-l" id="hobby-heading">
              Ihr neues Hobby
            </h2>
            <ul className="app-card-list">
              <li className="app-card-list__item">
                <article>
                  <h3 className="app-cards__heading">
                    <Link
                      href="/kurse"
                      className="govuk-link app-home-cards__link"
                    >
                      Bridge Schritt für Schritt lernen
                    </Link>
                  </h3>
                  <p className="govuk-body app-card-list__description">
                    Entdecken Sie Kurse und Webinare und finden Sie den
                    passenden Einstieg.
                  </p>
                </article>
              </li>
              <li className="app-card-list__item">
                <article>
                  <h3 className="app-cards__heading">
                    <Link
                      href="/quiz"
                      className="govuk-link app-home-cards__link"
                    >
                      Spielzüge und Reizung üben
                    </Link>
                  </h3>
                  <p className="govuk-body app-card-list__description">
                    Wenden Sie Ihr Wissen mit einer neuen Quizfrage an.
                  </p>
                </article>
              </li>
              <li className="app-card-list__item">
                <article>
                  <h3 className="app-cards__heading">
                    <Link
                      href="/holiday"
                      className="govuk-link app-home-cards__link"
                    >
                      Gemeinsam Bridge erleben
                    </Link>
                  </h3>
                  <p className="govuk-body app-card-list__description">
                    Lernen Sie Mitspielerinnen und Mitspieler auf begleiteten
                    Bridge-Reisen kennen.
                  </p>
                </article>
              </li>
            </ul>
          </section>

          <section
            className="govuk-grid-column-one-third"
            aria-labelledby="trips-heading"
          >
            <h2 className="govuk-heading-m" id="trips-heading">
              Kommende Reisen
            </h2>
            {upcoming[0] ? (
              <SummaryCard
                title="Nächste Bridge-Reise"
                action={{
                  href: `/holiday/${upcoming[0].id}`,
                  label: 'Details ansehen',
                  visuallyHiddenText: `zu ${upcoming[0].data.title}`,
                }}
              >
                <SummaryList
                  noBorder
                  rows={[
                    { key: 'Titel', value: upcoming[0].data.title },
                    {
                      key: 'Beginn',
                      value: <DateDisplay date={upcoming[0].data.time} />,
                    },
                  ]}
                />
              </SummaryCard>
            ) : (
              <p className="govuk-body">
                <ActionLink href="/holiday">
                  Alle Bridge-Reisen ansehen
                </ActionLink>
              </p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
