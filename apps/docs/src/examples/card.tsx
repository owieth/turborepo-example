import { Button } from '@repo/ui/components/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@repo/ui/components/card';

export function CardExample() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Invite your team</CardTitle>
        <CardDescription>Everyone works in the same project.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm">3 of 5 seats are taken.</CardContent>
      <CardFooter>
        <Button size="sm">Invite</Button>
      </CardFooter>
    </Card>
  );
}
