import Image from 'next/image';
import Link from 'next/link';
import { Suits } from '@components/content/Suits';
import portraitImage from '@assets/alex/portrait.webp';
import { SummaryList } from '@components/govuk/SummaryList';
import { ActionLink } from '@components/govuk/ActionLink';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import { Hero } from '@features/home/components/Hero';
import {
  getHolidayGroups,
  getRoutableQuizzes,
  getSortedBlogPosts,
} from '@lib/collections';
import { pickWeeklyItem } from '@features/quiz/weekly';
import { getEntryImage, getEntryImageAlt } from '@lib/content';
import { DateDisplay } from '@components/content/DateDisplay';
import { getBerlinToday, getSchedule } from '@features/calendar/calendar';
import { getCourseByHref } from '@features/calendar/courses';
import { formatTime } from '@lib/format';
import type { Metadata } from 'next';
import { siteDescription, siteName } from '@lib/site';
import { jsonLdString, personJsonLd, websiteJsonLd } from '@lib/seo';

export const metadata: Metadata = {
  title: { absolute: siteName },
  description: siteDescription,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    title: siteName,
    description: siteDescription,
    url: '/',
    siteName,
    locale: 'de_DE',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description: siteDescription,
  },
};

/** The Berlin date drives the course list, so refresh at least hourly. */
export const revalidate = 3600;

/** Value of a bold `**📍 Ort:** …` style line in a trip's Markdown body. */
function getLabelledLine(body: string, label: string) {
  const match = body.match(
    new RegExp(`^\\*\\*[^*\\n]*${label}:\\*\\*\\s*(.+)$`, 'm')
  );
  return match?.[1]?.trim();
}

export default async function HomePage() {
  const [posts, { upcoming }, quizzes] = await Promise.all([
    getSortedBlogPosts(),
    getHolidayGroups(),
    getRoutableQuizzes(),
  ]);
  // Quizzes are newest first; rotate through them oldest first.
  const weeklyQuiz = pickWeeklyItem([...quizzes].reverse());
  const latestPost = posts[0];
  const today = getBerlinToday();
  const upcomingCourses = getSchedule()
    .filter((entry) => entry.date >= today)
    .slice(0, 3)
    .map((entry) => {
      const definition = entry.href ? getCourseByHref(entry.href) : undefined;
      return {
        date: entry.date,
        time: entry.time,
        href: entry.href,
        title: definition?.title ?? entry.title,
        format: definition?.format,
      };
    });
  const nextTrip = upcoming[0];
  const tripImage = nextTrip && getEntryImage(nextTrip);
  const tripFacts = nextTrip
    ? [
        { key: 'Termin', value: getLabelledLine(nextTrip.body, 'Datum') },
        { key: 'Ort', value: getLabelledLine(nextTrip.body, 'Ort') },
      ].filter((row): row is { key: string; value: string } => !!row.value)
    : [];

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
                Kurse
              </ActionLink>
            </li>
            <li className="govuk-grid-column-one-third app-home-quick-links__item">
              <ActionLink href="/quiz" large>
                Quiz
              </ActionLink>
            </li>
            <li className="govuk-grid-column-one-third app-home-quick-links__item">
              <ActionLink href="/holiday" large>
                Reisen
              </ActionLink>
            </li>
            <li className="govuk-grid-column-one-third app-home-quick-links__item">
              <ActionLink href="/blog" large>
                Blog
              </ActionLink>
            </li>
            <li className="govuk-grid-column-one-third app-home-quick-links__item">
              <ActionLink href="/file" large>
                Unterlagen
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
                  <Suits text={latestPost.data.title} />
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
            className="govuk-grid-column-two-thirds"
            aria-labelledby="courses-heading"
          >
            <h2 className="govuk-heading-l" id="courses-heading">
              Nächste Kurstermine
            </h2>
            {upcomingCourses.length > 0 ? (
              <dl className="govuk-summary-list">
                {upcomingCourses.map((course, index) => (
                  <div className="govuk-summary-list__row" key={index}>
                    <dt className="govuk-summary-list__key">
                      <DateDisplay date={course.date} style="full" />
                      {course.time && (
                        <>
                          <br />
                          {formatTime(course.time)}
                        </>
                      )}
                    </dt>
                    <dd className="govuk-summary-list__value">
                      {course.href ? (
                        <Link className="govuk-link" href={course.href}>
                          {course.title}
                        </Link>
                      ) : (
                        course.title
                      )}
                      {course.format && (
                        <>
                          <br />
                          {course.format}
                        </>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="govuk-body">
                Zurzeit sind keine weiteren Kurstermine geplant.
              </p>
            )}
            <p className="govuk-body">
              <ActionLink href="/kurse">Alle Kurse und Termine</ActionLink>
            </p>
          </section>
        </div>

        {weeklyQuiz && (
          <div className="govuk-grid-row app-border-top-blue">
            <section
              className="govuk-grid-column-two-thirds"
              aria-labelledby="weekly-quiz-heading"
            >
              <h2 className="govuk-heading-l" id="weekly-quiz-heading">
                Quiz der Woche
              </h2>
              <h3 className="govuk-heading-m">
                <Link className="govuk-link" href={`/quiz/${weeklyQuiz.id}`}>
                  <Suits text={weeklyQuiz.data.title} />
                </Link>
              </h3>
              <p className="govuk-body">
                <ActionLink href="/quiz">Alle Quizfragen</ActionLink>
              </p>
            </section>
          </div>
        )}

        <div className="govuk-grid-row app-border-top-blue">
          <section
            className="govuk-grid-column-two-thirds"
            aria-labelledby="trips-heading"
          >
            <h2 className="govuk-heading-l" id="trips-heading">
              Nächste Bridge-Reise
            </h2>
            {nextTrip ? (
              <>
                <h3 className="govuk-heading-m">
                  <Link className="govuk-link" href={`/holiday/${nextTrip.id}`}>
                    <Suits text={nextTrip.data.title} />
                  </Link>
                </h3>
                {tripFacts.length > 0 && <SummaryList rows={tripFacts} />}
                <p className="govuk-body">
                  <ActionLink href="/holiday">
                    Alle Bridge-Reisen ansehen
                  </ActionLink>
                </p>
              </>
            ) : (
              <p className="govuk-body">
                <ActionLink href="/holiday">
                  Alle Bridge-Reisen ansehen
                </ActionLink>
              </p>
            )}
          </section>
          {tripImage && (
            <div className="govuk-grid-column-one-third">
              <Image
                src={tripImage}
                alt={getEntryImageAlt(nextTrip)}
                width={1600}
                height={1067}
                sizes="(min-width: 48.0625rem) 300px, 100vw"
                className="app-image"
              />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
