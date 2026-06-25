import { ShieldCheck, ShieldAlert, AlertTriangle } from 'lucide-react';

export default function ValidationPanel({ isValid, error, isInputEmpty }) {
  if (isInputEmpty) {
    return null;
  }

  return (
    <div className="w-full transition-all duration-300">
      {isValid ? (
        <div className="flex items-center gap-3 p-4 rounded-2xl border border-emerald-500/20 bg-emerald-50/50 dark:bg-emerald-950/10 text-emerald-800 dark:text-emerald-300 shadow-sm backdrop-blur-sm">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Valid JSON</h3>
            <p className="text-xs text-emerald-600 dark:text-emerald-400/80 mt-0.5">
              The JSON structure conforms to standard syntactic rules. Ready to format, minify, or export.
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row items-start gap-3 p-4 rounded-2xl border border-rose-500/20 bg-rose-50/50 dark:bg-rose-950/10 text-rose-800 dark:text-rose-300 shadow-sm backdrop-blur-sm">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold">Syntax Validation Error</h3>
            <p className="text-sm font-bold text-rose-600 dark:text-rose-400 mt-1 font-mono">
              {error.message}
            </p>
            
            <div className="flex flex-wrap gap-4 mt-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                Line: <strong className="font-mono text-rose-600 dark:text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded">{error.line}</strong>
              </span>
              <span className="flex items-center gap-1">
                Column: <strong className="font-mono text-rose-600 dark:text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded">{error.col}</strong>
              </span>
              {error.position !== null && (
                <span className="flex items-center gap-1">
                  Absolute Position: <strong className="font-mono text-slate-600 dark:text-slate-400">{error.position}</strong>
                </span>
              )}
            </div>

            <div className="mt-3 flex items-start gap-1.5 text-xs text-rose-700/85 dark:text-rose-300/85 bg-rose-500/5 p-2 rounded-xl border border-rose-500/10">
              <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" />
              <div>
                <span className="font-bold">Debugging Hint:</span>{' '}
                {error.message.toLowerCase().includes('position') || error.message.toLowerCase().includes('token') || error.message.toLowerCase().includes('expected') ? (
                  <span>Check for missing commas between key-value pairs, duplicate quotes, trailing commas, or unclosed brackets/curly braces.</span>
                ) : (
                  <span>Verify that strings use double-quotes, all keys are strings, and values are properly formatted JSON types.</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
