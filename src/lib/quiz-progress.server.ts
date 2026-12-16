import type { SupabaseClient } from '@supabase/supabase-js';

export type QuizAnswer = {
  quiz_id: string;
  is_correct: boolean;
  answered_at: string;
};

/** Server-only adapter for the `quiz_answers` table (first answer counts). */
export function createSupabaseQuizAnswers(
  supabase: Pick<SupabaseClient, 'from'>
) {
  return {
    async listForUser(userId: string): Promise<QuizAnswer[]> {
      const { data, error } = await supabase
        .from('quiz_answers')
        .select('quiz_id, is_correct, answered_at')
        .eq('user_id', userId);
      if (error) throw error;
      return (data ?? []) as QuizAnswer[];
    },
    /** user_id defaults to auth.uid(); a duplicate (23505) keeps the first answer. */
    async record(quizId: string, isCorrect: boolean): Promise<void> {
      const { error } = await supabase
        .from('quiz_answers')
        .insert({ quiz_id: quizId, is_correct: isCorrect });
      if (error && error.code !== '23505') throw error;
    },
    async exportForUser(userId: string): Promise<Record<string, unknown>[]> {
      const { data, error } = await supabase
        .from('quiz_answers')
        .select('*')
        .eq('user_id', userId);
      if (error) throw error;
      return data ?? [];
    },
  };
}
