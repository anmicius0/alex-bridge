'use client';

import { useRef, useState, type FormEvent } from 'react';
import { ErrorSummary } from '@components/govuk/ErrorSummary';
import { InsetText } from '@components/govuk/InsetText';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import { Panel } from '@components/govuk/Panel';
import { Tag } from '@components/govuk/Tag';
import { Pagination } from '@components/govuk/Pagination';

type Choice = { choiceText: string; isCorrect: boolean };

export function QuizQuestion({
  choices,
  explanation,
  nextQuestionUrl,
}: {
  choices: Choice[];
  explanation: string;
  nextQuestionUrl?: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (selected === null) {
      setValidationError(true);
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }
    setValidationError(false);
    setSubmitted(true);
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  const isCorrect =
    submitted && selected !== null && Boolean(choices[selected]?.isCorrect);

  return (
    <div className="govuk-!-margin-bottom-7">
      {validationError && (
        <ErrorSummary
          summaryRef={errorSummaryRef}
          errors={[
            {
              href: '#quiz-choice-0',
              text: 'Bitte wählen Sie eine Antwort aus.',
            },
          ]}
        />
      )}

      {submitted && (
        <div
          ref={resultRef}
          tabIndex={-1}
          role="group"
          aria-label={
            isCorrect
              ? 'Ergebnis: Antwort richtig'
              : 'Ergebnis: Antwort nicht richtig'
          }
          className={isCorrect ? 'govuk-!-margin-bottom-6' : undefined}
        >
          {isCorrect ? (
            <Panel headingLevel={2} title="Hervorragend!">
              Ihre Antwort ist richtig.
            </Panel>
          ) : (
            <NotificationBanner title="Ergebnis">
              <p className="govuk-notification-banner__heading">
                Knapp daneben — die richtige Antwort ist markiert.
              </p>
            </NotificationBanner>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div
          className={`govuk-form-group${validationError ? ' govuk-form-group--error' : ''}`}
        >
          <fieldset
            className="govuk-fieldset"
            aria-describedby={validationError ? 'quiz-choice-error' : undefined}
          >
            <legend className="govuk-fieldset__legend govuk-fieldset__legend--m">
              <h2 className="govuk-fieldset__heading">Ihre Antwort wählen</h2>
            </legend>
            {validationError && (
              <p id="quiz-choice-error" className="govuk-error-message">
                <span className="govuk-visually-hidden">Fehler:</span> Bitte
                wählen Sie eine Antwort aus.
              </p>
            )}
            <div className="govuk-radios" data-module="govuk-radios">
              {choices.map((choice, index) => {
                const inputId = `quiz-choice-${index}`;
                const letter = String.fromCharCode(65 + index);
                return (
                  <div key={inputId} className="govuk-radios__item">
                    <input
                      className="govuk-radios__input"
                      id={inputId}
                      name="quiz-answer"
                      type="radio"
                      value={index}
                      checked={selected === index}
                      disabled={submitted}
                      onChange={() => {
                        setSelected(index);
                        setValidationError(false);
                      }}
                    />
                    <label
                      className="govuk-label govuk-radios__label"
                      htmlFor={inputId}
                    >
                      <strong>{letter}:</strong> {choice.choiceText}
                      {submitted && choice.isCorrect && (
                        <>
                          {' '}
                          <Tag colour="green">Richtig</Tag>
                        </>
                      )}
                      {submitted && selected === index && !choice.isCorrect && (
                        <>
                          {' '}
                          <Tag colour="red">Ihre Wahl</Tag>
                        </>
                      )}
                    </label>
                  </div>
                );
              })}
            </div>
          </fieldset>
        </div>
        {!submitted && (
          <button
            type="submit"
            className="govuk-button"
            data-module="govuk-button"
          >
            Antwort prüfen
          </button>
        )}
      </form>

      {submitted && (
        <InsetText>
          <h3 className="govuk-heading-s">Analyse &amp; Erläuterung</h3>
          <p className="govuk-body">{explanation}</p>
        </InsetText>
      )}

      {nextQuestionUrl && (
        <Pagination
          next={{ href: nextQuestionUrl, label: 'Nächste Quizfrage' }}
          ariaLabel="Quiznavigation"
        />
      )}
    </div>
  );
}
