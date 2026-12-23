import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_ACCOUNTS,
  INITIAL_HISTORY,
  INITIAL_INSIGHTS,
  INITIAL_POSTS,
  INITIAL_SETTINGS,
  INITIAL_SYNC_ACTIVITY,
} from '../data/demoData';
import {
  AiInsight,
  AppSettings,
  ContentPost,
  HistoricalSnapshot,
  PlatformAccount,
  PlatformId,
  SyncActivity,
} from '../types';

interface SairalContextValue {
  accounts: PlatformAccount[];
  posts: ContentPost[];
  history: HistoricalSnapshot[];
  syncActivity: SyncActivity[];
  insights: AiInsight[];
  settings: AppSettings;
  isGeneratingInsights: boolean;
  togglePlatformConnection: (id: PlatformId) => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
  resetDemoData: () => void;
  generateInsights: () => Promise<void>;
}

const STORAGE_KEY = 'sairal_demo_state_v1';

const SairalContext = createContext<SairalContextValue | null>(null);

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function SairalProvider({ children }: { children: React.ReactNode }) {
  const saved = loadState();
  const [accounts, setAccounts] = useState<PlatformAccount[]>(saved?.accounts || INITIAL_ACCOUNTS);
  const [posts, setPosts] = useState<ContentPost[]>(saved?.posts || INITIAL_POSTS);
  const [history, setHistory] = useState<HistoricalSnapshot[]>(saved?.history || INITIAL_HISTORY);
  const [syncActivity, setSyncActivity] = useState<SyncActivity[]>(saved?.syncActivity || INITIAL_SYNC_ACTIVITY);
  const [insights, setInsights] = useState<AiInsight[]>(saved?.insights || INITIAL_INSIGHTS);
  const [settings, setSettings] = useState<AppSettings>(saved?.settings || INITIAL_SETTINGS);
  const [isGeneratingInsights, setIsGeneratingInsights] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ accounts, posts, history, syncActivity, insights, settings })
    );
  }, [accounts, posts, history, syncActivity, insights, settings]);

  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
      document.body.className = 'bg-[#0B0D12] text-[#F8FAFC] antialiased';
    } else {
      root.classList.remove('dark');
      document.body.className = 'bg-[#F7F8FC] text-[#171923] antialiased';
    }
  }, [settings.theme]);

  const togglePlatformConnection = (id: PlatformId) => {
    const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.id !== id) return acc;
        const nextConnected = !acc.connected;
        return {
          ...acc,
          connected: nextConnected,
          lastSync: nextConnected ? now : 'Disconnected',
          credentialStatus: nextConnected ? 'Demo Active' : 'Awaiting API Credentials',
        };
      })
    );
    setSyncActivity((prev) => [
      {
        id: `sync-${Date.now()}`,
        platform: id,
        action: 'Toggled demo connection status',
        status: 'Demo',
        timestamp: now,
        itemsSynced: 0,
      },
      ...prev.slice(0, 9),
    ]);
  };

  const updateSettings = (patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setAccounts(INITIAL_ACCOUNTS);
    setPosts(INITIAL_POSTS);
    setHistory(INITIAL_HISTORY);
    setSyncActivity(INITIAL_SYNC_ACTIVITY);
    setInsights(INITIAL_INSIGHTS);
    setSettings((prev) => ({ ...INITIAL_SETTINGS, theme: prev.theme }));
  };

  const generateInsights = async () => {
    setIsGeneratingInsights(true);
    const connected = accounts.filter((a) => a.connected);
    const totalFollowers = connected.reduce((s, a) => s + a.followers, 0);
    const avgEngagementRate = Number(
      (connected.reduce((s, a) => s + a.avgEngagementRate, 0) / Math.max(connected.length, 1)).toFixed(2)
    );
    const topPlatform = [...connected].sort((a, b) => b.followers - a.followers)[0]?.name || 'TikTok';

    const payload = {
      totalFollowers,
      avgEngagementRate,
      topPlatform,
      totalPosts: posts.length,
    };

    try {
      const res = await fetch('/api/insights/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ metrics: payload }),
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.insights) && data.insights.length > 0) {
          setInsights(data.insights);
          setIsGeneratingInsights(false);
          return;
        }
      }
    } catch {
      // Backend optional in pure frontend demo mode; fall through to local rule-based insights
    }

    const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setInsights([
      {
        id: `ins-${Date.now()}-1`,
        category: 'Performance',
        title: `${topPlatform} leads your creator growth`,
        summary: `Connected channels total ${totalFollowers.toLocaleString()} followers with ${avgEngagementRate}% average engagement.`,
        recommendation: `Prioritize ${topPlatform} short-form hooks and cross-post top clips to Instagram Reels.`,
        source: 'Rule-Based Fallback',
        createdAt: now,
      },
      ...INITIAL_INSIGHTS.slice(0, 2).map((item, i) => ({
        ...item,
        id: `ins-${Date.now()}-${i + 2}`,
        createdAt: now,
      })),
    ]);
    setIsGeneratingInsights(false);
  };

  return (
    <SairalContext.Provider
      value={{
        accounts,
        posts,
        history,
        syncActivity,
        insights,
        settings,
        isGeneratingInsights,
        togglePlatformConnection,
        updateSettings,
        resetDemoData,
        generateInsights,
      }}
    >
      {children}
    </SairalContext.Provider>
  );
}

export function useSairal() {
  const ctx = useContext(SairalContext);
  if (!ctx) throw new Error('useSairal must be used within SairalProvider');
  return ctx;
}
