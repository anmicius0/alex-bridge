'use server';

import { createClient, getUser } from '@lib/supabase/server';
import { getRoutableQuizzes } from '@lib/collections';
import { createSupabaseQuizAnswers } from '@lib/quiz-progress.server';
import { resolveQuizAnswer } from '@features/quiz/answer';

/**
 * Store a signed-in user's answer. Correctness is computed here from the
 * Markdown content, never taken from the client. Signed-out calls and invalid
 * input are ignored; storage errors are logged, never thrown to the client.
 */
export async function recordQuizAnswer(
  quizId: string,
  choiceIndex: number
): Promise<void> {
  try {
    // Cheap type check before the network call to Supabase Auth.
    if (typeof quizId !== 'string' || typeof choiceIndex !== 'number') return;
    const user = await getUser();
    if (!user) return;

    const answer = resolveQuizAnswer(
      await getRoutableQuizzes(),
      quizId,
      choiceIndex
    );
    if (!answer) return;

    await createSupabaseQuizAnswers(await createClient()).record(
      answer.quizId,
      answer.isCorrect
    );
  } catch (error) {
    console.error('recordQuizAnswer failed', error);
  }
}
