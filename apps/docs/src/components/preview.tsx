export function Preview({ children }: { children: React.ReactNode }) {
  return (
    <div className="not-prose my-4 flex flex-wrap items-center gap-3 rounded-lg border p-6">
      {children}
    </div>
  );
}
