'use client';

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

export function TabsDemo() {
  return (
    <Tabs defaultValue="kurse">
      <TabsList>
        <TabsTrigger value="kurse">Kurse</TabsTrigger>
        <TabsTrigger value="reisen">Reisen</TabsTrigger>
        <TabsTrigger value="archiv">Archiv</TabsTrigger>
      </TabsList>
      <TabsContent value="kurse">
        <p className="type-paragraph-s">Laufende Kurse und Termine.</p>
      </TabsContent>
      <TabsContent value="reisen">
        <p className="type-paragraph-s">Bridge-Kulturreisen im Überblick.</p>
      </TabsContent>
      <TabsContent value="archiv">
        <p className="type-paragraph-s">Vergangene Reihen und Beiträge.</p>
      </TabsContent>
    </Tabs>
  );
}
