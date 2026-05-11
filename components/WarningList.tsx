export function WarningList({ warnings }: { warnings: string[] }) {
  if (!warnings.length) return null;
  return (
    <div className="mt-3 p-3 bg-red-500/10 rounded border border-red-500/20">
      <h4 className="text-xs text-red-400/80 uppercase tracking-wider mb-1.5 font-semibold">Warnings</h4>
      <ul className="space-y-1">
        {warnings.map((w, i) => (
          <li key={i} className="flex items-start text-sm text-red-400">
            <span className="mr-2">•</span>
            <span>{w}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
