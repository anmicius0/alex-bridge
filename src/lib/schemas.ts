import { z } from 'zod';

const commonSchema = z.object({ title: z.string() });

export const blogSchema = commonSchema.extend({ time: z.coerce.date() });
export const fileSchema = commonSchema.extend({
  date: z.coerce.date(),
  description: z.string().optional(),
  attachments: z.array(z.string()).optional(),
});
export const holidaySchema = commonSchema.extend({ time: z.coerce.date() });
export const quizSchema = commonSchema.extend({
  date: z.coerce.date().optional(),
  choices: z
    .array(z.object({ choiceText: z.string(), isCorrect: z.boolean() }))
    .min(2)
    .refine(
      (choices) => choices.some((choice) => choice.isCorrect),
      'Mindestens eine Antwort muss korrekt sein.'
    ),
  explanation: z.string(),
});

export const collectionSchemas = {
  blog: blogSchema,
  file: fileSchema,
  holiday: holidaySchema,
  quiz: quizSchema,
} as const;
export type CardCollection = keyof typeof collectionSchemas;
export interface CollectionEntry<C extends CardCollection = CardCollection> {
  id: string;
  collection: C;
  data: z.infer<(typeof collectionSchemas)[C]>;
  body: string;
}
