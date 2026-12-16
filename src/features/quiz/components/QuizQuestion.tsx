'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { ErrorSummary } from '@components/govuk/ErrorSummary';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import { Tag } from '@components/govuk/Tag';
import { Pagination } from '@components/govuk/Pagination';
import { Suits } from '@components/content/Suits';
import { recordQuizAnswer } from '@features/quiz/actions';

const letterFor = (index: number) => String.fromCharCode(65 + index);

type Choice = { choiceText: string; isCorrect: boolean };

export function QuizQuestion({
  quizId,
  choices,
  explanation,
  nextQuestionUrl,
  nextQuestionLabel,
}: {
  quizId: string;
  choices: Choice[];
  explanation: string;
  nextQuestionUrl?: string;
  nextQuestionLabel?: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!validationError) return;
    const title = document.title;
    document.title = `Fehler: ${title}`;
    return () => {
      document.title = title;
    };
  }, [validationError]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (selected === null) {
      setValidationError(true);
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }
    setValidationError(false);
    setSubmitted(true);
    // Fire and forget: saving progress must never break the quiz.
    recordQuizAnswer(quizId, selected).catch(() => {});
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  const isCorrect =
    submitted && selected !== null && Boolean(choices[selected]?.isCorrect);
  const correctIndex = choices.findIndex((choice) => choice.isCorrect);
  const correctAnswer = `${letterFor(correctIndex)}: ${choices[correctIndex]?.choiceText}`;
  const errorText = `Wählen Sie eine der Antworten ${letterFor(0)} bis ${letterFor(choices.length - 1)} aus, um sie zu prüfen`;
  const errorSlot = validationError
    ? document.getElementById('error-summary-slot')
    : null;

  return (
    <div className="govuk-!-margin-top-6 govuk-!-margin-bottom-7">
      {errorSlot &&
        createPortal(
          <ErrorSummary
            summaryRef={errorSummaryRef}
            errors={[{ href: '#quiz-choice-0', text: errorText }]}
          />,
          errorSlot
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
        >
          <NotificationBanner
            title="Ergebnis"
            variant={isCorrect ? 'success' : 'default'}
          >
            <p className="govuk-notification-banner__heading">
              {isCorrect
                ? 'Ihre Antwort ist richtig.'
                : `Ihre Antwort ist nicht richtig. Richtig ist ${correctAnswer}`}
            </p>
          </NotificationBanner>
        </div>
      )}

      {!submitted && (
        <form onSubmit={handleSubmit} noValidate>
          <div
            className={`govuk-form-group${validationError ? ' govuk-form-group--error' : ''}`}
          >
            <fieldset
              className="govuk-fieldset"
              aria-describedby={
                validationError ? 'quiz-choice-error' : undefined
              }
            >
              <legend className="govuk-fieldset__legend govuk-fieldset__legend--m">
                <h2 className="govuk-fieldset__heading">
                  Was ist Ihre Antwort?
                </h2>
              </legend>
              {validationError && (
                <p id="quiz-choice-error" className="govuk-error-message">
                  <span className="govuk-visually-hidden">Fehler:</span>{' '}
                  {errorText}
                </p>
              )}
              <div className="govuk-radios" data-module="govuk-radios">
                {choices.map((choice, index) => {
                  const inputId = `quiz-choice-${index}`;
                  const letter = letterFor(index);
                  return (
                    <div key={choice.choiceText} className="govuk-radios__item">
                      <input
                        className="govuk-radios__input"
                        id={inputId}
                        name="quiz-answer"
                        type="radio"
                        value={index}
                        checked={selected === index}
                        onChange={() => {
                          setSelected(index);
                        }}
                      />
                      <label
                        className="govuk-label govuk-radios__label"
                        htmlFor={inputId}
                      >
                        <strong>{letter}:</strong>{' '}
                        <Suits text={choice.choiceText} />
                      </label>
                    </div>
                  );
                })}
              </div>
            </fieldset>
          </div>
          <button
            type="submit"
            className="govuk-button"
            data-module="govuk-button"
          >
            Antwort prüfen
          </button>
        </form>
      )}

      {submitted && (
        <section aria-labelledby="quiz-explanation">
          <h2 className="govuk-heading-m">Antworten im Überblick</h2>
          <ul className="govuk-list govuk-list--spaced">
            {choices.map((choice, index) => (
              <li key={choice.choiceText}>
                <strong>{letterFor(index)}:</strong>{' '}
                <Suits text={choice.choiceText} />
                {index === selected && ' (Ihre Antwort)'}
                {choice.isCorrect && (
                  <>
                    {' '}
                    <Tag colour="green">Richtig</Tag>
                  </>
                )}
                {index === selected && !choice.isCorrect && (
                  <>
                    {' '}
                    <Tag colour="red">Falsch</Tag>
                  </>
                )}
              </li>
            ))}
          </ul>
          <h2 className="govuk-heading-m" id="quiz-explanation">
            Erläuterung
          </h2>
          <p className="govuk-body">
            <Suits text={explanation} />
          </p>
        </section>
      )}

      {nextQuestionUrl && (
        <Pagination
          next={{ href: nextQuestionUrl, label: nextQuestionLabel }}
          ariaLabel="Quiznavigation"
        />
      )}
    </div>
  );
}
