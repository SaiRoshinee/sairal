import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useSairal } from '../context/SairalContext';
import { ContentPost, PlatformId } from '../types';

export function ContentLibrary() {
  const { posts } = useSairal();
  const [query, setQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState<'all' | PlatformId>('all');
  const [sortBy, setSortBy] = useState<'date' | 'views' | 'likes' | 'engagement'>('date');
  const [selectedPost, setSelectedPost] = useState<ContentPost | null>(null);

  const filtered = useMemo(() => {
    return posts
      .filter((p) => (platformFilter === 'all' ? true : p.platform === platformFilter))
      .filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.caption.toLowerCase().includes(query.toLowerCase())
      )
      .sort((a, b) => {
        if (sortBy === 'views') return b.views - a.views;
        if (sortBy === 'likes') return b.likes - a.likes;
        if (sortBy === 'engagement') return b.engagementRate - a.engagementRate;
        return b.publishedAt.localeCompare(a.publishedAt);
      });
  }, [posts, query, platformFilter, sortBy]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Content Library</h1>
        <p className="text-sm text-slate-500 dark:text-[#A1A1AA] mt-1">
          Search, filter, sort, and inspect your unified synthetic post performance.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or caption..."
            className="w-full pl-9 pr-3 py-2 rounded-lg text-sm bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
          />
        </div>
        <select
          value={platformFilter}
          onChange={(e) => setPlatformFilter(e.target.value as 'all' | PlatformId)}
          className="px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A]"
        >
          <option value="all">All Platforms</option>
          <option value="instagram">Instagram</option>
          <option value="youtube">YouTube</option>
          <option value="tiktok">TikTok</option>
          <option value="x">X</option>
          <option value="facebook">Facebook</option>
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'date' | 'views' | 'likes' | 'engagement')}
          className="px-3 py-2 rounded-lg text-sm bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A]"
        >
          <option value="date">Sort: Newest</option>
          <option value="views">Sort: Most Views</option>
          <option value="likes">Sort: Most Likes</option>
          <option value="engagement">Sort: Engagement Rate</option>
        </select>
      </div>

      {/* Table */}
      <div className="rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A] overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="border-b border-slate-200 dark:border-[#272D3A] text-xs uppercase text-slate-500 dark:text-[#A1A1AA]">
            <tr>
              <th className="px-4 py-3">Post</th>
              <th className="px-4 py-3">Platform</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3 text-right">Views</th>
              <th className="px-4 py-3 text-right">Likes</th>
              <th className="px-4 py-3 text-right">Comments</th>
              <th className="px-4 py-3 text-right">Shares</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-[#272D3A]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-slate-500 dark:text-[#A1A1AA]">
                  No posts match your current filters.
                </td>
              </tr>
            ) : (
              filtered.map((post) => (
                <tr
                  key={post.id}
                  onClick={() => setSelectedPost(post)}
                  className="hover:bg-slate-50 dark:hover:bg-[#0B0D12]/60 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3 max-w-xs">
                    <div className="font-medium truncate">{post.title}</div>
                    <div className="text-xs text-slate-500 dark:text-[#A1A1AA] truncate">
                      {post.caption}
                    </div>
                  </td>
                  <td className="px-4 py-3 capitalize">{post.platform}</td>
                  <td className="px-4 py-3">{post.contentType}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-[#A1A1AA]">{post.publishedAt}</td>
                  <td className="px-4 py-3 text-right font-medium">{post.views.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right">{post.likes.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right">{post.comments.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right">{post.shares.toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Post Detail Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="max-w-lg w-full rounded-xl bg-white dark:bg-[#151923] border border-slate-200 dark:border-[#272D3A] p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase text-[#7C3AED] dark:text-[#8B5CF6]">
                  {selectedPost.platform} • {selectedPost.contentType}
                </span>
                <h3 className="text-lg font-bold mt-1">{selectedPost.title}</h3>
              </div>
              <button
                onClick={() => setSelectedPost(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#0B0D12]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-600 dark:text-[#A1A1AA]">{selectedPost.caption}</p>
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0B0D12]">
                <div className="text-xs text-slate-500 dark:text-[#A1A1AA]">Views</div>
                <div className="font-bold">{selectedPost.views.toLocaleString()}</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0B0D12]">
                <div className="text-xs text-slate-500 dark:text-[#A1A1AA]">Likes</div>
                <div className="font-bold">{selectedPost.likes.toLocaleString()}</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0B0D12]">
                <div className="text-xs text-slate-500 dark:text-[#A1A1AA]">Engagement</div>
                <div className="font-bold text-emerald-500">{selectedPost.engagementRate}%</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0B0D12]">
                <div className="text-xs text-slate-500 dark:text-[#A1A1AA]">Comments</div>
                <div className="font-bold">{selectedPost.comments.toLocaleString()}</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0B0D12]">
                <div className="text-xs text-slate-500 dark:text-[#A1A1AA]">Shares</div>
                <div className="font-bold">{selectedPost.shares.toLocaleString()}</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0B0D12]">
                <div className="text-xs text-slate-500 dark:text-[#A1A1AA]">Reach</div>
                <div className="font-bold">{selectedPost.reach.toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
