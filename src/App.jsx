import { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import EditorPanel from './components/EditorPanel';
import OutputPanel from './components/OutputPanel';
import ValidationPanel from './components/ValidationPanel';
import Toast from './components/Toast';
import Footer from './components/Footer';
import { validateJson, formatJson, minifyJson } from './utils/jsonEngine';
import { getInitialTheme, applyTheme } from './utils/theme';

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme());
  const [inputJson, setInputJson] = useState('');
  const [debouncedInput, setDebouncedInput] = useState('');
  const [spacing, setSpacing] = useState('2');
  const [mode, setMode] = useState('format');
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedInput(inputJson);
    }, 200);
    return () => clearTimeout(handler);
  }, [inputJson]);

  const addToast = (message, type = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, message }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const validation = useMemo(() => {
    return validateJson(debouncedInput);
  }, [debouncedInput]);

  const outputJson = useMemo(() => {
    if (!debouncedInput || debouncedInput.trim() === '' || !validation.isValid) {
      return '';
    }
    try {
      if (mode === 'minify') {
        return minifyJson(debouncedInput);
      }
      return formatJson(debouncedInput, spacing);
    } catch {
      return '';
    }
  }, [debouncedInput, spacing, mode, validation.isValid]);

  const handleFormat = () => {
    if (!inputJson || inputJson.trim() === '') {
      addToast('Input is empty. Please enter JSON.', 'error');
      return;
    }
    
    setDebouncedInput(inputJson);
    
    const check = validateJson(inputJson);
    if (check.isValid) {
      setMode('format');
      addToast('JSON formatted successfully!', 'success');
    } else {
      addToast('Cannot format: JSON is invalid.', 'error');
    }
  };

  const handleMinify = () => {
    if (!inputJson || inputJson.trim() === '') {
      addToast('Input is empty. Please enter JSON.', 'error');
      return;
    }

    setDebouncedInput(inputJson);

    const check = validateJson(inputJson);
    if (check.isValid) {
      setMode('minify');
      addToast('JSON minified successfully!', 'success');
    } else {
      addToast('Cannot minify: JSON is invalid.', 'error');
    }
  };

  const handleClear = () => {
    setInputJson('');
    setDebouncedInput('');
    setMode('format');
    addToast('Editor cleared.', 'success');
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const isInputEmpty = !inputJson || inputJson.trim() === '';

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
        
        <div className="flex flex-col gap-1">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
            Developer JSON Suite
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Validate, pretty print, structure, and compress JSON objects in real-time. Direct clipboard exports, syntax checks, and file parsing.
          </p>
        </div>

        <ValidationPanel 
          isValid={validation.isValid} 
          error={validation.error} 
          isInputEmpty={isInputEmpty} 
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          
          <EditorPanel 
            value={inputJson} 
            onChange={(val) => {
              setInputJson(val);
              setMode('format');
            }} 
            onClear={handleClear} 
            error={validation.error}
            addToast={addToast} 
          />

          <OutputPanel 
            value={outputJson} 
            onFormat={handleFormat} 
            onMinify={handleMinify} 
            spacing={spacing} 
            setSpacing={(space) => {
              setSpacing(space);
              setMode('format');
            }} 
            addToast={addToast} 
          />
          
        </div>
      </main>

      <Toast toasts={toasts} removeToast={removeToast} />

      <Footer />
    </div>
  );
}
