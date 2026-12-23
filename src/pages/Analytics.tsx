import { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useSairal } from '../context/SairalContext';

export function Analytics() {
  const { accounts, history } = useSairal();
  const [range, setRange] = useState<'7d' | '30d' | '90d'>('30d');

  const slicedHistory = range === '7d' ? history.slice(-3) : history;
  const platformData = accounts.map((a) => ({
    name: a.name,
    followers: a.followers,
    engagement: a.avgEngagementRate,
    views: Math.round(a.totalViews / 1000),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
          <p className="text-sm text-slate-500 dark:text-[#A1A1AA] mt-1">
            Engagement, views, audience growth, and platform comparison.
          </p>
        </div>
        <div className="flex items-center gap-1 bg-white dark:bg-[#151923] p-1 rounded-lg border border-slate-200 dark:border-[#272D3A]">
          {(['7d', '30d', '90d'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                range === r
                  ? 'bg-[#7C3AED] dark:bg-[#8B5CF6] text-white'
                  : 'text-slate-500 dark:text-[#A1A1AA]'
              }`}
            >
              {r.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-5 rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A]">
          <h2 className="font-semibold mb-4">Views & Likes Over Time</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={slicedHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#272D3A" opacity={0.3} />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#A1A1AA" />
                <YAxis tick={{ fontSize: 12 }} stroke="#A1A1AA" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#151923',
                    borderColor: '#272D3A',
                    borderRadius: '8px',
                    color: '#F8FAFC',
                  }}
                />
                <Line type="monotone" dataKey="views" stroke="#8B5CF6" strokeWidth={2} name="Views" />
                <Line type="monotone" dataKey="likes" stroke="#10B981" strokeWidth={2} name="Likes" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A]">
          <h2 className="font-semibold mb-4">Platform Comparison (Followers)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={platformData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#272D3A" opacity={0.3} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#A1A1AA" />
                <YAxis tick={{ fontSize: 12 }} stroke="#A1A1AA" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#151923',
                    borderColor: '#272D3A',
                    borderRadius: '8px',
                    color: '#F8FAFC',
                  }}
                />
                <Bar dataKey="followers" fill="#8B5CF6" radius={[6, 6, 0, 0]} name="Followers" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
