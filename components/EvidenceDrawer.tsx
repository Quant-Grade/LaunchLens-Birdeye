import { LaunchLensToken } from "@/lib/types";

export function EvidenceDrawer({ token }: { token: LaunchLensToken }) {
  return (
    <div className="mt-4 p-4 bg-slate-900 rounded-lg border border-slate-800 text-sm">
      <h4 className="font-semibold text-slate-300 mb-2">Evidence & Receipts</h4>
      
      <div className="space-y-4">
        <div>
          <h5 className="text-xs text-slate-500 uppercase tracking-wider mb-1">Receipts</h5>
          <ul className="space-y-1">
            {token.evidence.map((receipt, i) => (
              <li key={i} className="flex justify-between border-b border-slate-800/50 pb-1">
                <span className="text-slate-400">{receipt.label}</span>
                <span className="font-mono text-slate-300">{String(receipt.value)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h5 className="text-xs text-slate-500 uppercase tracking-wider mb-1">Endpoint Status</h5>
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            {Object.entries(token.endpointStatus).map(([key, status]) => (
              <div key={key} className={`p-1.5 rounded flex justify-between ${status.ok ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                <span className="truncate mr-2">{key}</span>
                <span>{status.status || 'ERR'}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center text-xs text-slate-500 pt-2 border-t border-slate-800">
          <span>Captured: {token.capturedAt}</span>
          <span className="uppercase">{token.dataMode}</span>
        </div>
      </div>
    </div>
  );
}
