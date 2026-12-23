import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Share2,
  Library,
  BarChart3,
  Sparkles,
  GitCompare,
  TrendingUp,
  FileSpreadsheet,
  Settings,
  Sun,
  Moon,
  RotateCcw,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useSairal } from '../context/SairalContext';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/platforms', label: 'Connected Platforms', icon: Share2 },
  { to: '/content', label: 'Content Library', icon: Library },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/insights', label: 'AI Insights', icon: Sparkles },
  { to: '/compare', label: 'Content Comparison', icon: GitCompare },
  { to: '/growth', label: 'Growth Tracker', icon: TrendingUp },
  { to: '/reports', label: 'Reports', icon: FileSpreadsheet },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { settings, updateSettings, resetDemoData } = useSairal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const collapsed = settings.compactSidebar;

  return (
    <div className="min-h-screen flex bg-[#F7F8FC] dark:bg-[#0B0D12] text-[#171923] dark:text-[#F8FAFC]">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 flex flex-col border-r border-slate-200 dark:border-[#272D3A] bg-white dark:bg-[#11151D] transition-all duration-200 ${
          collapsed ? 'w-20' : 'w-64'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 dark:border-[#272D3A]">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-[#7C3AED] dark:bg-[#8B5CF6] flex items-center justify-center text-white font-bold shrink-0">
              S
            </div>
            {!collapsed && (
              <div className="truncate">
                <div className="font-bold tracking-tight text-base leading-none">SAIRAL</div>
                <div className="text-[11px] text-slate-500 dark:text-[#A1A1AA] truncate mt-0.5">
                  Creator Intelligence
                </div>
              </div>
            )}
          </div>
          <button
            onClick={() => updateSettings({ compactSidebar: !collapsed })}
            className="hidden lg:flex p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-[#151923] text-slate-500 dark:text-[#A1A1AA]"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-[#151923]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#7C3AED]/10 dark:bg-[#8B5CF6]/15 text-[#7C3AED] dark:text-[#8B5CF6]'
                    : 'text-slate-600 dark:text-[#A1A1AA] hover:bg-slate-100 dark:hover:bg-[#151923] hover:text-slate-900 dark:hover:text-[#F8FAFC]'
                }`
              }
              title={collapsed ? label : undefined}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {!collapsed && <span className="truncate">{label}</span>}
            </NavLink>
          ))}
        </nav>

        {!collapsed && (
          <div className="p-3 m-3 rounded-lg bg-slate-100 dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A] text-xs">
            <div className="font-semibold text-[#7C3AED] dark:text-[#8B5CF6]">
              Your Content. Your Performance. Your Growth.
            </div>
            <p className="text-slate-500 dark:text-[#A1A1AA] mt-1">
              Synthetic demo dataset active.
            </p>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 flex items-center justify-between px-4 lg:px-6 border-b border-slate-200 dark:border-[#272D3A] bg-white/80 dark:bg-[#11151D]/80 backdrop-blur sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[#151923]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
              DEMO MODE — SYNTHETIC DATA
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-[#272D3A] hover:bg-slate-100 dark:hover:bg-[#151923] transition-colors"
              title="Reset Demo Data"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset Demo Data</span>
            </button>
            <button
              onClick={() =>
                updateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })
              }
              className="p-2 rounded-lg border border-slate-200 dark:border-[#272D3A] hover:bg-slate-100 dark:hover:bg-[#151923] transition-colors"
              title="Toggle theme"
            >
              {settings.theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
