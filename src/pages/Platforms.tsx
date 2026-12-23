import { CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { useSairal } from '../context/SairalContext';

export function Platforms() {
  const { accounts, togglePlatformConnection } = useSairal();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Connected Platforms</h1>
        <p className="text-sm text-slate-500 dark:text-[#A1A1AA] mt-1">
          Manage demo platform connections. Live OAuth requires official API credentials in backend .env.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {accounts.map((acc) => (
          <div
            key={acc.id}
            className="p-5 rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-lg font-semibold">{acc.name}</h2>
                  <p className="text-xs text-slate-500 dark:text-[#A1A1AA]">{acc.handle}</p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                    acc.connected
                      ? 'bg-emerald-500/15 text-emerald-500'
                      : 'bg-amber-500/15 text-amber-500'
                  }`}
                >
                  {acc.connected ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" /> Connected (Demo)
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-3.5 h-3.5" /> {acc.credentialStatus}
                    </>
                  )}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-slate-200 dark:border-[#272D3A]">
                <div>
                  <div className="text-xs text-slate-500 dark:text-[#A1A1AA]">Followers</div>
                  <div className="font-semibold mt-0.5">{acc.followers.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-[#A1A1AA]">Posts</div>
                  <div className="font-semibold mt-0.5">{acc.totalPosts}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-[#A1A1AA]">Eng. Rate</div>
                  <div className="font-semibold mt-0.5">{acc.avgEngagementRate}%</div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 dark:border-[#272D3A] flex items-center justify-between">
              <span className="text-xs text-slate-500 dark:text-[#A1A1AA] flex items-center gap-1">
                <RefreshCw className="w-3 h-3" /> {acc.lastSync}
              </span>
              <button
                onClick={() => togglePlatformConnection(acc.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  acc.connected
                    ? 'border border-rose-500/40 text-rose-500 hover:bg-rose-500/10'
                    : 'bg-[#7C3AED] dark:bg-[#8B5CF6] text-white hover:opacity-90'
                }`}
              >
                {acc.connected ? 'Disconnect' : 'Connect (Demo)'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
