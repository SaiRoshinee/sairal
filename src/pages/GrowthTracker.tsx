import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useSairal } from '../context/SairalContext';

export function GrowthTracker() {
  const { history } = useSairal();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Growth Tracker</h1>
        <p className="text-sm text-slate-500 dark:text-[#A1A1AA] mt-1">
          Historical synthetic snapshots for followers, engagement trends, views, and publishing cadence.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-5 rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A]">
          <h2 className="font-semibold mb-4">Follower Growth</h2>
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
                <Area type="monotone" dataKey="followers" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A]">
          <h2 className="font-semibold mb-4">Publishing Activity (Posts / Period)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={history}>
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
                <Bar dataKey="postsPublished" fill="#10B981" radius={[6, 6, 0, 0]} name="Posts" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
