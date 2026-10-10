'use client';

import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';

export function ToastDemo() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.add({
          title: 'Anmeldung gespeichert.',
          description: 'Wir haben Ihren Platz im Tageskurs reserviert.',
          type: 'success',
        })
      }
    >
      Toast auslösen
    </Button>
  );
}
