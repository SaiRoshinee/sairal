import { Users, FileText, Eye, Heart, MessageCircle, Share2, Radio, TrendingUp, Sparkles } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useSairal } from '../context/SairalContext';
import { Link } from 'react-router-dom';

export function Dashboard() {
  const { accounts, posts, history, syncActivity, insights } = useSairal();
  const connected = accounts.filter((a) => a.connected);

  const totalFollowers = connected.reduce((s, a) => s + a.followers, 0);
  const totalPosts = connected.reduce((s, a) => s + a.totalPosts, 0);
  const totalViews = posts.reduce((s, p) => s + p.views, 0);
  const totalLikes = posts.reduce((s, p) => s + p.likes, 0);
  const totalComments = posts.reduce((s, p) => s + p.comments, 0);
  const totalShares = posts.reduce((s, p) => s + p.shares, 0);
  const totalReach = posts.reduce((s, p) => s + p.reach, 0);
  const totalImpressions = posts.reduce((s, p) => s + p.impressions, 0);
  const avgEngagement = connected.length
    ? (connected.reduce((s, a) => s + a.avgEngagementRate, 0) / connected.length).toFixed(1)
    : '0.0';

  const stats = [
    { label: 'Total Followers', value: totalFollowers.toLocaleString(), icon: Users },
    { label: 'Total Posts', value: totalPosts.toLocaleString(), icon: FileText },
    { label: 'Views', value: totalViews.toLocaleString(), icon: Eye },
    { label: 'Likes', value: totalLikes.toLocaleString(), icon: Heart },
    { label: 'Comments', value: totalComments.toLocaleString(), icon: MessageCircle },
    { label: 'Shares', value: totalShares.toLocaleString(), icon: Share2 },
    { label: 'Reach', value: totalReach.toLocaleString(), icon: Radio },
    { label: 'Impressions', value: totalImpressions.toLocaleString(), icon: TrendingUp },
    { label: 'Engagement Rate', value: `${avgEngagement}%`, icon: Sparkles },
  ];

  const topPosts = [...posts].sort((a, b) => b.views - a.views).slice(0, 4);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-slate-500 dark:text-[#A1A1AA] mt-1">
          Unified creator performance across {connected.length} connected demo platforms.
        </p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="p-4 rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-[#A1A1AA]">{label}</span>
              <Icon className="w-4 h-4 text-[#7C3AED] dark:text-[#8B5CF6]" />
            </div>
            <div className="text-2xl font-bold mt-2">{value}</div>
          </div>
        ))}
      </div>

      {/* Growth Chart + AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-5 rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Follower & Views Growth</h2>
            <span className="text-xs text-slate-500 dark:text-[#A1A1AA]">Last 30 days (Demo)</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history}>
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
                <Area
                  type="monotone"
                  dataKey="followers"
                  stroke="#8B5CF6"
                  fill="#8B5CF6"
                  fillOpacity={0.2}
                  name="Followers"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A] flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
              AI Insights
            </h2>
            <Link to="/insights" className="text-xs text-[#7C3AED] dark:text-[#8B5CF6] hover:underline">
              View all
            </Link>
          </div>
          <div className="space-y-3 flex-1">
            {insights.slice(0, 3).map((ins) => (
              <div
                key={ins.id}
                className="p-3 rounded-lg bg-slate-50 dark:bg-[#0B0D12] border border-slate-200 dark:border-[#272D3A]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#7C3AED] dark:text-[#8B5CF6]">
                    {ins.category}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-[#272D3A] text-slate-600 dark:text-[#A1A1AA]">
                    {ins.source}
                  </span>
                </div>
                <div className="text-sm font-medium mt-1">{ins.title}</div>
                <p className="text-xs text-slate-500 dark:text-[#A1A1AA] mt-1 line-clamp-2">
                  {ins.recommendation}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Performing Content + Recent Sync Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-5 rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Top-Performing Content</h2>
            <Link to="/content" className="text-xs text-[#7C3AED] dark:text-[#8B5CF6] hover:underline">
              Content Library
            </Link>
          </div>
          <div className="space-y-3">
            {topPosts.map((post) => (
              <div
                key={post.id}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-[#0B0D12] border border-slate-200 dark:border-[#272D3A]"
              >
                <div className="min-w-0 pr-3">
                  <div className="text-sm font-medium truncate">{post.title}</div>
                  <div className="text-xs text-slate-500 dark:text-[#A1A1AA] capitalize mt-0.5">
                    {post.platform} • {post.contentType} • {post.publishedAt}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-semibold">{post.views.toLocaleString()}</div>
                  <div className="text-xs text-emerald-500">{post.engagementRate}% eng</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A]">
          <h2 className="font-semibold mb-4">Recent Synchronization Activity</h2>
          <div className="space-y-3">
            {syncActivity.slice(0, 5).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-[#0B0D12] border border-slate-200 dark:border-[#272D3A]"
              >
                <div>
                  <div className="text-sm font-medium capitalize">{item.platform}</div>
                  <div className="text-xs text-slate-500 dark:text-[#A1A1AA]">{item.action}</div>
                </div>
                <div className="text-right">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#8B5CF6]/15 text-[#8B5CF6]">
                    {item.status}
                  </span>
                  <div className="text-[11px] text-slate-500 dark:text-[#A1A1AA] mt-1">
                    {item.timestamp}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
