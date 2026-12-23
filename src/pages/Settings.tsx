import { useEffect, useState } from 'react';
import { RotateCcw, Sun, Moon, CheckCircle2, AlertCircle } from 'lucide-react';
import { useSairal } from '../context/SairalContext';

export function Settings() {
  const { settings, updateSettings, resetDemoData } = useSairal();
  const [backendStatus, setBackendStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [geminiConfigured, setGeminiConfigured] = useState(false);

  useEffect(() => {
    fetch('/api/health')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        setBackendStatus('online');
        setGeminiConfigured(Boolean(data.geminiConfigured));
      })
      .catch(() => setBackendStatus('offline'));
  }, []);

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-sm text-slate-500 dark:text-[#A1A1AA] mt-1">
          Appearance, demo data controls, and backend/AI configuration status.
        </p>
      </div>

      <div className="p-5 rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A] space-y-4">
        <h2 className="font-semibold">Appearance</h2>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium">Theme</div>
            <div className="text-xs text-slate-500 dark:text-[#A1A1AA]">
              Switch between dark-first and light mode.
            </div>
          </div>
          <button
            onClick={() =>
              updateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })
            }
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium border border-slate-200 dark:border-[#272D3A]"
          >
            {settings.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            {settings.theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
          </button>
        </div>
      </div>

      <div className="p-5 rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A] space-y-4">
        <h2 className="font-semibold">API & AI Configuration Status</h2>
        <div className="flex items-center justify-between text-sm">
          <span>Backend API (http://localhost:4000)</span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            {backendStatus === 'online' ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Online
              </>
            ) : (
              <>
                <AlertCircle className="w-4 h-4 text-amber-500" /> Offline (Using LocalStorage Demo)
              </>
            )}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span>Google Gemini API</span>
          <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-[#0B0D12]">
            {geminiConfigured ? 'Configured in Backend .env' : 'Not Configured (Rule-Based Fallback Active)'}
          </span>
        </div>
      </div>

      <div className="p-5 rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A] flex items-center justify-between">
        <div>
          <h2 className="font-semibold">Demo Data</h2>
          <p className="text-xs text-slate-500 dark:text-[#A1A1AA] mt-0.5">
            Restore the original synthetic dataset for all five platforms.
          </p>
        </div>
        <button
          onClick={resetDemoData}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-rose-500/40 text-rose-500 hover:bg-rose-500/10"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Demo Data
        </button>
      </div>
    </div>
  );
}
