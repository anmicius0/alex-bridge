import { defineCollection, z } from 'astro:content';
import { contentGlob } from '@lib/content-loader';

const commonSchema = z.object({ title: z.string() });

export const blogSchema = commonSchema.extend({
  time: z.coerce.date(),
});

export const fileSchema = commonSchema.extend({
  date: z.coerce.date(), // Required for file
  description: z.string().optional(),
  attachments: z.array(z.string()).optional(),
});

export const holidaySchema = commonSchema.extend({ time: z.coerce.date() });

export const quizSchema = commonSchema.extend({
  date: z.date().optional(),
  choices: z.array(
    z.object({
      choiceText: z.string(),
      isCorrect: z.boolean(),
    })
  ).min(2).refine((choices) => choices.some((choice) => choice.isCorrect), 'Mindestens eine Antwort muss korrekt sein.'),
  explanation: z.string(),
});

export const collections = {
  blog: defineCollection({
    loader: contentGlob('./src/content/blog'),
    schema: blogSchema,
  }),
  file: defineCollection({
    loader: contentGlob('./src/content/file'),
    schema: fileSchema,
  }),
  holiday: defineCollection({
    loader: contentGlob('./src/content/holiday'),
    schema: holidaySchema,
  }),
  quiz: defineCollection({
    loader: contentGlob('./src/content/quiz'),
    schema: quizSchema,
  }),
};
