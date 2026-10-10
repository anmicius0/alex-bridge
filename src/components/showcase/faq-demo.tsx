'use client';

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

export function FaqDemo() {
  return (
    <Accordion defaultValue={['faq-1']}>
      <AccordionItem value="faq-1">
        <AccordionTrigger>Für wen eignet sich der Kurs?</AccordionTrigger>
        <AccordionContent>
          <p className="type-paragraph-s">
            Für alle mit Grundkenntnissen, die ruhig und systematisch aufbauen
            wollen.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="faq-2">
        <AccordionTrigger>Was ist mitzubringen?</AccordionTrigger>
        <AccordionContent>
          <p className="type-paragraph-s">
            Nichts außer Neugier — Material liegt bereit.
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
