import { useState } from 'react';
import { Copy, Check, Download, FileJson, Minimize2, AlignLeft } from 'lucide-react';

export default function OutputPanel({ 
  value, 
  onFormat, 
  onMinify, 
  spacing, 
  setSpacing, 
  addToast 
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      addToast('Copied formatted JSON to clipboard!', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      addToast('Failed to copy to clipboard.', 'error');
    }
  };

  const handleDownload = () => {
    if (!value) return;
    try {
      const blob = new Blob([value], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'formatted.json';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      addToast('JSON file download started.', 'success');
    } catch {
      addToast('Failed to download file.', 'error');
    }
  };

  const highlightJson = (jsonStr) => {
    if (!jsonStr) return '';
    
    let escaped = jsonStr
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    return escaped.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
      (match) => {
        let cls = 'text-amber-600 dark:text-amber-400 font-mono';
        if (/^"/.test(match)) {
          if (/:$/.test(match)) {
            cls = 'text-violet-600 dark:text-violet-400 font-semibold';
          } else {
            cls = 'text-emerald-600 dark:text-emerald-400';
          }
        } else if (/true|false/.test(match)) {
          cls = 'text-sky-600 dark:text-sky-400 font-bold';
        } else if (/null/.test(match)) {
          cls = 'text-slate-400 dark:text-slate-500 italic';
        }
        return `<span class="${cls}">${match}</span>`;
      }
    );
  };

  const highlightedHtml = highlightJson(value);

  return (
    <div className="flex flex-col h-[550px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm transition-all overflow-hidden">
      
      <div className="flex flex-wrap items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 backdrop-blur-sm gap-2">
        <div className="flex items-center gap-2">
          <FileJson className="h-4.5 w-4.5 text-brand-600 dark:text-brand-400" />
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Formatted JSON</h2>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200/55 dark:border-slate-700/55 mr-1">
            {[
              { label: '2 Spaces', value: '2' },
              { label: '4 Spaces', value: '4' },
              { label: 'Tab', value: 'tab' }
            ].map((opt) => (
              <button
                key={opt.value}
                onClick={() => setSpacing(opt.value)}
                type="button"
                className={`px-2 py-1 text-[11px] font-medium rounded-md transition-all ${
                  spacing === opt.value
                    ? 'bg-white dark:bg-slate-900 shadow-sm text-slate-900 dark:text-white font-semibold'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            onClick={onFormat}
            disabled={!value}
            type="button"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-brand-600 hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg shadow-sm hover:shadow active:scale-95 transition-all"
          >
            <AlignLeft className="h-3.5 w-3.5" />
            <span>Format</span>
          </button>

          <button
            onClick={onMinify}
            disabled={!value}
            type="button"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg active:scale-95 transition-all"
          >
            <Minimize2 className="h-3.5 w-3.5" />
            <span>Minify</span>
          </button>

          <button
            onClick={handleCopy}
            disabled={!value}
            type="button"
            title="Copy Output"
            aria-label="Copy formatted JSON"
            className="inline-flex items-center justify-center p-1.5 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
          </button>

          <button
            onClick={handleDownload}
            disabled={!value}
            type="button"
            title="Download JSON File"
            aria-label="Download JSON file"
            className="inline-flex items-center justify-center p-1.5 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
          >
            <Download className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 bg-slate-50/30 dark:bg-slate-900/10 font-mono text-xs leading-6 select-text select-all">
        {value ? (
          <pre 
            dangerouslySetInnerHTML={{ __html: highlightedHtml }} 
            className="font-mono text-xs leading-6 overflow-x-auto text-slate-800 dark:text-slate-200 whitespace-pre"
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 dark:text-slate-600 gap-2">
            <FileJson className="h-10 w-10 stroke-[1.5]" />
            <p className="text-sm font-medium">Valid formatted JSON output will appear here</p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between px-4 py-2 border-t border-slate-100 dark:border-slate-800/60 bg-slate-50/20 dark:bg-slate-900/20 text-xs text-slate-500 dark:text-slate-400">
        <span className="font-medium text-slate-400">Output Mode: {value && !value.includes('\n') ? 'Minified' : 'Pretty Printed'}</span>
        {value && (
          <div className="flex items-center gap-3">
            <span>Size: <strong className="font-mono text-slate-600 dark:text-slate-300">{(new Blob([value]).size / 1024).toFixed(2)} KB</strong></span>
          </div>
        )}
      </div>
    </div>
  );
}
