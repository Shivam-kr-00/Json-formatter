
import { Mail, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-slate-950/50 backdrop-blur-sm py-8 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Shivam Kumar
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Internship Trial Task — JSON Formatter & Validator
            </p>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            <a 
              href="mailto:your-email@example.com" 
              className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300 transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              shivam082524@gmail.com
            </a>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 flex items-center justify-center sm:justify-end gap-1 mt-1">
              Made with <Heart className="h-2.5 w-2.5 text-rose-500 fill-rose-500 animate-pulse" /> for Digital Heroes &copy; {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
