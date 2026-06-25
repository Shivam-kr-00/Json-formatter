import { Sun, Moon, Braces, Mail, ExternalLink } from 'lucide-react';

export default function Navbar({ theme, toggleTheme }) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-md shadow-brand-500/20">
              <Braces className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-brand-600 to-indigo-500 bg-clip-text text-transparent dark:from-brand-400 dark:to-indigo-300">
                JSON Studio
              </span>
              <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 leading-none">
                Formatter & Validator
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            
            <div className="hidden md:flex flex-col items-end border-r border-slate-200 dark:border-slate-800 pr-6 text-right">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Developer</span>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200">Shivam Kumar</span>
              <a 
                href="mailto:your-email@example.com" 
                className="flex items-center gap-1 text-[11px] text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300 transition-colors mt-0.5"
              >
                <Mail className="h-3 w-3" />
                shivam082524@gmail.com
              </a>
            </div>

            <div className="md:hidden flex flex-col items-end text-right">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Shivam Kumar</span>
              <a 
                href="mailto:your-email@example.com" 
                className="text-[10px] text-brand-600 dark:text-brand-400 hover:underline"
              >
                your-email@example.com
              </a>
            </div>

            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 rounded-xl shadow-md hover:shadow-lg shadow-brand-500/25 dark:shadow-brand-900/25 transition-all duration-300 active:scale-95 group overflow-hidden"
            >
              <span className="absolute inset-0 w-full h-full bg-white/10 transform -skew-x-12 translate-x-full group-hover:translate-x-[-100%] transition-transform duration-1000 ease-out" />
              <span>Built for Digital Heroes</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 transition-all duration-300 active:scale-95 focus-ring"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            
          </div>

        </div>
      </div>
    </header>
  );
}
