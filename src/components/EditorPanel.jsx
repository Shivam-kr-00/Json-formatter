import { useRef, useEffect } from 'react';
import { Upload, Clipboard, Trash2, HelpCircle, Code } from 'lucide-react';

export default function EditorPanel({ 
  value, 
  onChange, 
  onClear, 
  error, 
  addToast 
}) {
  const textareaRef = useRef(null);
  const gutterRef = useRef(null);

  const lines = value.split('\n');
  const lineCount = lines.length;
  const charCount = value.length;

  const handleScroll = (e) => {
    if (gutterRef.current) {
      gutterRef.current.scrollTop = e.target.scrollTop;
    }
  };

  useEffect(() => {
    if (gutterRef.current && textareaRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  }, [value]);

  const loadSample = () => {
    const sample = {
      "id": "hero-007",
      "name": "Digital Hero",
      "active": true,
      "roles": ["developer", "designer", "QA"],
      "skills": {
        "frontend": "React & Tailwind CSS",
        "backend": "Node.js",
        "testing": "Automation & Manual"
      },
      "projectsCount": 12,
      "metadata": null
    };
    onChange(JSON.stringify(sample, null, 2));
    addToast('Sample JSON loaded successfully!', 'success');
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      readFile(file);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      readFile(file);
    }
  };

  const readFile = (file) => {
    const MAX_FILE_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_FILE_SIZE) {
      addToast('File is too large. Max size limit is 5MB.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      onChange(event.target.result);
      addToast(`Successfully loaded ${file.name}!`, 'success');
    };
    reader.onerror = () => {
      addToast('Error reading file.', 'error');
    };
    reader.readAsText(file);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      onChange(text);
      addToast('Pasted JSON from clipboard.', 'success');
    } catch {
      addToast('Failed to read clipboard. Please paste manually.', 'error');
    }
  };

  return (
    <div 
      className="flex flex-col h-[550px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm transition-all overflow-hidden"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <Code className="h-4.5 w-4.5 text-brand-600 dark:text-brand-400" />
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Input JSON</h2>
        </div>
        
        <div className="flex items-center gap-1.5">
          <button
            onClick={loadSample}
            type="button"
            title="Load Sample JSON"
            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/30 rounded-lg transition-colors border border-brand-100 dark:border-brand-950/50"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Sample</span>
          </button>
          
          <button
            onClick={handlePaste}
            type="button"
            title="Paste from Clipboard"
            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            <Clipboard className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Paste</span>
          </button>

          <label className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer transition-colors">
            <Upload className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Upload</span>
            <input 
              type="file" 
              accept=".json,application/json" 
              onChange={handleFileUpload} 
              className="hidden" 
            />
          </label>

          <button
            onClick={onClear}
            type="button"
            title="Clear Editor"
            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-colors"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Clear</span>
          </button>
        </div>
      </div>

      <div className="relative flex flex-1 overflow-hidden min-h-0 bg-white dark:bg-slate-900">
        
        <div 
          ref={gutterRef}
          className="editor-gutter w-12 text-right select-none pr-3 border-r border-slate-200/60 dark:border-slate-800/60 bg-slate-50/30 dark:bg-slate-900/30 text-slate-400 dark:text-slate-600 overflow-y-auto no-scrollbar font-mono text-xs leading-6 pt-4"
        >
          {lines.map((_, index) => {
            const lineNum = index + 1;
            const isErrorLine = error && error.line === lineNum;
            return (
              <div 
                key={lineNum}
                className={`px-1 transition-colors ${
                  isErrorLine 
                    ? 'bg-rose-500/10 text-rose-500 font-bold border-r-2 border-rose-500 animate-pulse-error font-semibold' 
                    : ''
                }`}
              >
                {lineNum}
              </div>
            );
          })}
        </div>

        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onScroll={handleScroll}
          placeholder="Paste or type your JSON here...&#10;Or drag and drop a .json file here."
          aria-label="JSON Input Text"
          wrap="off"
          className="editor-textarea flex-1 p-4 bg-transparent outline-none border-none resize-none font-mono text-xs leading-6 overflow-auto text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 select-text focus:ring-0"
          spellCheck="false"
        />
      </div>

      <div className="flex items-center justify-between px-4 py-2 border-t border-slate-100 dark:border-slate-800/60 bg-slate-50/20 dark:bg-slate-900/20 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-4">
          <span>Lines: <strong className="text-slate-700 dark:text-slate-300 font-mono">{lineCount}</strong></span>
          <span>Characters: <strong className="text-slate-700 dark:text-slate-300 font-mono">{charCount}</strong></span>
        </div>
        <span className="hidden sm:inline text-[10px] text-slate-400">Supports drag & drop</span>
      </div>
    </div>
  );
}
