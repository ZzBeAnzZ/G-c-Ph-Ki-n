import { BlogCard } from '../components/common/BlogCard';
import { Header } from '../components/common/Header';
import { ProductVisual } from '../components/common/ProductVisual';
import { useStore } from '../context/StoreContext';
import { BLOG_POSTS } from '../data/mockData';

interface BlogDetailScreenProps {
  postId: string;
}

export function BlogDetailScreen({ postId }: BlogDetailScreenProps) {
  const { navigate } = useStore();
  const post = BLOG_POSTS.find((p) => p.id === postId) ?? BLOG_POSTS[0];
  const related = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <div className="pb-24">
      <Header mode="subpage" title="Chi tiết bài viết" />

      <main className="max-w-3xl mx-auto px-4 pt-4 space-y-6">
        <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="aspect-[16/9] bg-slate-100">
            <ProductVisual image={post.image} visualKind="photo" alt={post.title} />
          </div>

          <div className="p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-blue-700">{post.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{post.date}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
              {post.title}
            </h1>

            <p className="text-sm font-medium text-slate-700 leading-relaxed bg-slate-50 border border-slate-200/80 rounded-xl p-3.5">
              {post.excerpt}
            </p>

            <div className="space-y-3.5 text-[15px] text-slate-700 leading-relaxed pt-1">
              {post.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </article>

        <section className="space-y-3">
          <h2 className="font-display text-base font-bold text-slate-900">
            Bài viết liên quan
          </h2>
          <div className="space-y-3">
            {related.map((item) => (
              <BlogCard
                key={item.id}
                post={item}
                onClick={() => navigate({ name: 'blog_detail', postId: item.id })}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
