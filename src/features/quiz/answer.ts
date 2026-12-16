type QuizLike = {
  id: string;
  data: { choices: readonly { isCorrect: boolean }[] };
};

/** Quiz ids as used in URLs: letters, digits, `_` and `-`, at most 200 chars. */
const quizIdPattern = /^[\w-]{1,200}$/;

/**
 * Validates untrusted input from the client and computes correctness from the
 * quiz content. Returns null for anything that must not be stored.
 */
export function resolveQuizAnswer(
  quizzes: readonly QuizLike[],
  quizId: unknown,
  choiceIndex: unknown
): { quizId: string; isCorrect: boolean } | null {
  if (typeof quizId !== 'string' || !quizIdPattern.test(quizId)) return null;
  if (typeof choiceIndex !== 'number' || !Number.isInteger(choiceIndex))
    return null;
  if (choiceIndex < 0) return null;
  const quiz = quizzes.find((entry) => entry.id === quizId);
  const choice = quiz?.data.choices[choiceIndex];
  if (!choice) return null;
  return { quizId, isCorrect: choice.isCorrect === true };
}
