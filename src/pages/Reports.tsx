import { useState } from 'react';
import { Download } from 'lucide-react';
import { useSairal } from '../context/SairalContext';

export function Reports() {
  const { accounts, posts } = useSairal();
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d'>('30d');

  const downloadCsv = () => {
    const headers = ['ID', 'Platform', 'Title', 'Type', 'Published', 'Views', 'Likes', 'Comments', 'Shares', 'EngagementRate'];
    const rows = posts.map((p) => [
      p.id,
      p.platform,
      `"${p.title.replace(/"/g, '""')}"`,
      p.contentType,
      p.publishedAt,
      p.views,
      p.likes,
      p.comments,
      p.shares,
      p.engagementRate,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sairal-report-${dateRange}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Reports</h1>
          <p className="text-sm text-slate-500 dark:text-[#A1A1AA] mt-1">
            Performance summaries, platform breakdown, and CSV export.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value as '7d' | '30d' | '90d')}
            className="px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A]"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <button
            onClick={downloadCsv}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#7C3AED] dark:bg-[#8B5CF6] text-white hover:opacity-90"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A] overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="border-b border-slate-200 dark:border-[#272D3A] text-xs uppercase text-slate-500 dark:text-[#A1A1AA]">
            <tr>
              <th className="px-4 py-3">Platform</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Followers</th>
              <th className="px-4 py-3 text-right">Posts</th>
              <th className="px-4 py-3 text-right">Total Views</th>
              <th className="px-4 py-3 text-right">Avg. Engagement</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-[#272D3A]">
            {accounts.map((acc) => (
              <tr key={acc.id}>
                <td className="px-4 py-3 font-medium">{acc.name}</td>
                <td className="px-4 py-3">{acc.connected ? 'Connected (Demo)' : 'Disconnected'}</td>
                <td className="px-4 py-3 text-right">{acc.followers.toLocaleString()}</td>
                <td className="px-4 py-3 text-right">{acc.totalPosts}</td>
                <td className="px-4 py-3 text-right">{acc.totalViews.toLocaleString()}</td>
                <td className="px-4 py-3 text-right">{acc.avgEngagementRate}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
