export function ReasonList({ reasons }: { reasons: string[] }) {
  if (!reasons.length) return null;
  return (
    <div className="mt-4">
      <h4 className="text-xs text-slate-500 uppercase tracking-wider mb-2">Key Reasons</h4>
      <ul className="space-y-1.5">
        {reasons.slice(0, 3).map((r, i) => (
          <li key={i} className="flex items-start text-sm text-slate-300">
            <span className="mr-2 text-slate-500">•</span>
            <span>{r}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
