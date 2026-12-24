import { Input } from '@repo/ui/components/input';

export function InputExample() {
  return (
    <Input
      type="search"
      aria-label="Search projects"
      placeholder="Search projects"
      className="max-w-sm"
    />
  );
}
