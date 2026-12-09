import { useMemo, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { BlogCard } from '../components/common/BlogCard';
import { EmptyState } from '../components/common/EmptyState';
import { Header } from '../components/common/Header';
import { SearchBar } from '../components/common/SearchBar';
import { useStore } from '../context/StoreContext';
import { BLOG_POSTS } from '../data/mockData';
import { BlogCategory } from '../types';

const BLOG_CATEGORIES: (BlogCategory | 'Tất cả')[] = [
  'Tất cả',
  'Mẹo sử dụng',
  'Tin công nghệ',
  'Hướng dẫn',
  'Review sản phẩm',
];

export function BlogListScreen() {
  const { navigate } = useStore();
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<BlogCategory | 'Tất cả'>('Tất cả');

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((p) => {
      const matchCat = selectedCat === 'Tất cả' || p.category === selectedCat;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [query, selectedCat]);

  return (
    <div className="pb-24">
      <Header mode="home" />

      <main className="max-w-5xl mx-auto px-4 pt-4 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h1 className="font-display text-lg font-bold text-slate-900">
            Blog công nghệ & mẹo hay
          </h1>
          <div className="w-full sm:w-72">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Tìm kiếm bài viết..."
            />
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {BLOG_CATEGORIES.map((cat) => {
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {filteredPosts.length === 0 ? (
          <EmptyState
            icon={<BookOpen className="w-7 h-7" />}
            title="Chưa tìm thấy bài viết phù hợp"
            description="Thử tìm với từ khóa khác hoặc xem tất cả chuyên mục."
            actionLabel="Xem tất cả bài viết"
            onAction={() => {
              setQuery('');
              setSelectedCat('Tất cả');
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPosts.map((post) => (
              <BlogCard
                key={post.id}
                post={post}
                layout="vertical"
                onClick={() => navigate({ name: 'blog_detail', postId: post.id })}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
