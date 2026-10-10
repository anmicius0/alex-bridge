import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';

export function CardsDemo() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Tageskurs Reizung</CardTitle>
          <CardDescription>
            Ein ruhiger Einstieg in ungestörte Reizung.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="type-paragraph-s">
            Kartentitel in Inter 600, Fließtext eine Stufe darunter im
            Serifenschnitt.
          </p>
        </CardContent>
        <CardFooter>
          <Button>Anmelden</Button>
        </CardFooter>
      </Card>
      <div className="dark rounded-xl">
        <Card className="border-0">
          <CardHeader>
            <CardTitle>Abend im dunklen Raum</CardTitle>
            <CardDescription>
              Dunkle Kapitel tragen helle Schrift.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="type-paragraph-s">
              Ivory-Flächen als primäre Aktion im dunklen Kontext.
            </p>
          </CardContent>
          <CardFooter>
            <Button variant="secondary">Reservieren</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
