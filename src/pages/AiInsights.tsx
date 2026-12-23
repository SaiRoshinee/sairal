import { Sparkles, RefreshCw } from 'lucide-react';
import { useSairal } from '../context/SairalContext';

export function AiInsights() {
  const { insights, generateInsights, isGeneratingInsights } = useSairal();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Insights</h1>
          <p className="text-sm text-slate-500 dark:text-[#A1A1AA] mt-1">
            Uses Gemini via backend when configured, with automatic rule-based fallback.
          </p>
        </div>
        <button
          onClick={generateInsights}
          disabled={isGeneratingInsights}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#7C3AED] dark:bg-[#8B5CF6] text-white hover:opacity-90 disabled:opacity-50"
        >
          {isGeneratingInsights ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
          {isGeneratingInsights ? 'Generating...' : 'Generate Insights'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {insights.map((ins) => (
          <div
            key={ins.id}
            className="p-5 rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#8B5CF6]/15 text-[#8B5CF6]">
                  {ins.category}
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-[#0B0D12] text-slate-500 dark:text-[#A1A1AA]">
                  {ins.source}
                </span>
              </div>
              <h2 className="font-semibold text-base mt-3">{ins.title}</h2>
              <p className="text-sm text-slate-600 dark:text-[#A1A1AA] mt-2">{ins.summary}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-[#272D3A]">
              <div className="text-xs font-semibold text-emerald-500">Recommendation</div>
              <p className="text-xs text-slate-600 dark:text-[#A1A1AA] mt-1">{ins.recommendation}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
