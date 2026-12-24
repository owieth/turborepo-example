import { Button } from '@repo/ui/components/button';

export function ButtonSizesExample() {
  return (
    <>
      <Button>Default</Button>
      <Button size="sm">Small</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Add">
        +
      </Button>
    </>
  );
}
