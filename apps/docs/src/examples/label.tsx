import { Input } from '@repo/ui/components/input';
import { Label } from '@repo/ui/components/label';

export function LabelExample() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="project-name">Project name</Label>
      <Input id="project-name" />
    </div>
  );
}
