import { StartButton } from '@components/govuk/StartButton';

export function Hero() {
  return (
    <section className="app-home-hero" aria-labelledby="home-hero-title">
      <div className="govuk-width-container">
        <div className="govuk-grid-row">
          <div className="govuk-grid-column-two-thirds">
            <h1 className="govuk-heading-xl" id="home-hero-title">
              Bring dein Bridge auf ein neues Niveau – Onlineunterricht mit Alexander
            </h1>
            <StartButton href="/kurse" label="Kurse finden" inverse />
          </div>
        </div>
      </div>
    </section>
  );
}
