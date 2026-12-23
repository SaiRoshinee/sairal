export type PlatformId = 'instagram' | 'youtube' | 'facebook' | 'tiktok' | 'x';

export interface PlatformAccount {
  id: PlatformId;
  name: string;
  handle: string;
  followers: number;
  connected: boolean;
  isDemo: boolean;
  lastSync: string;
  credentialStatus: 'Demo Active' | 'Awaiting API Credentials';
  avgEngagementRate: number;
  totalPosts: number;
  totalViews: number;
}

export interface ContentPost {
  id: string;
  platform: PlatformId;
  title: string;
  caption: string;
  contentType: 'Reel' | 'Short' | 'Video' | 'Carousel' | 'Post' | 'Thread';
  publishedAt: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  reach: number;
  impressions: number;
  engagementRate: number;
}

export interface HistoricalSnapshot {
  date: string;
  followers: number;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  engagementRate: number;
  postsPublished: number;
}

export interface SyncActivity {
  id: string;
  platform: PlatformId;
  action: string;
  status: 'Success' | 'Demo';
  timestamp: string;
  itemsSynced: number;
}

export interface AiInsight {
  id: string;
  category: 'Content' | 'Performance' | 'Posting' | 'Growth' | 'Audience';
  title: string;
  summary: string;
  recommendation: string;
  source: 'Gemini AI' | 'Rule-Based Fallback';
  createdAt: string;
}

export interface AppSettings {
  theme: 'dark' | 'light';
  demoMode: boolean;
  aiEnabled: boolean;
  compactSidebar: boolean;
  defaultDateRange: '7d' | '30d' | '90d';
}
