import { useState } from 'react';
import { useSairal } from '../context/SairalContext';

export function ContentComparison() {
  const { posts } = useSairal();
  const [leftId, setLeftId] = useState(posts[0]?.id || '');
  const [rightId, setRightId] = useState(posts[1]?.id || '');

  const left = posts.find((p) => p.id === leftId);
  const right = posts.find((p) => p.id === rightId);

  const metrics: { label: string; key: 'views' | 'likes' | 'comments' | 'shares' | 'reach' | 'engagementRate'; suffix?: string }[] = [
    { label: 'Views', key: 'views' },
    { label: 'Likes', key: 'likes' },
    { label: 'Comments', key: 'comments' },
    { label: 'Shares', key: 'shares' },
    { label: 'Reach', key: 'reach' },
    { label: 'Engagement Rate', key: 'engagementRate', suffix: '%' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Content Comparison</h1>
        <p className="text-sm text-slate-500 dark:text-[#A1A1AA] mt-1">
          Select two posts to compare performance side by side.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <select
          value={leftId}
          onChange={(e) => setLeftId(e.target.value)}
          className="px-3 py-2.5 rounded-lg text-sm bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A]"
        >
          {posts.map((p) => (
            <option key={p.id} value={p.id}>
              [{p.platform.toUpperCase()}] {p.title}
            </option>
          ))}
        </select>
        <select
          value={rightId}
          onChange={(e) => setRightId(e.target.value)}
          className="px-3 py-2.5 rounded-lg text-sm bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A]"
        >
          {posts.map((p) => (
            <option key={p.id} value={p.id}>
              [{p.platform.toUpperCase()}] {p.title}
            </option>
          ))}
        </select>
      </div>

      {left && right && (
        <div className="rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A] overflow-hidden">
          <div className="grid grid-cols-3 p-4 border-b border-slate-200 dark:border-[#272D3A] font-semibold text-sm">
            <div>Metric</div>
            <div className="truncate pr-2">{left.title}</div>
            <div className="truncate">{right.title}</div>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-[#272D3A]">
            {metrics.map(({ label, key, suffix = '' }) => {
              const lVal = left[key];
              const rVal = right[key];
              return (
                <div key={key} className="grid grid-cols-3 p-4 text-sm items-center">
                  <div className="text-slate-500 dark:text-[#A1A1AA]">{label}</div>
                  <div className={`font-semibold ${lVal >= rVal ? 'text-emerald-500' : ''}`}>
                    {lVal.toLocaleString()}
                    {suffix}
                  </div>
                  <div className={`font-semibold ${rVal >= lVal ? 'text-emerald-500' : ''}`}>
                    {rVal.toLocaleString()}
                    {suffix}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
