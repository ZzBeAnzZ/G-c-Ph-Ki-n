import { BlogPost } from '../../types';
import { ProductVisual } from './ProductVisual';

interface BlogCardProps {
  post: BlogPost;
  onClick: () => void;
  layout?: 'horizontal' | 'vertical';
}

export function BlogCard({ post, onClick, layout = 'horizontal' }: BlogCardProps) {
  if (layout === 'vertical') {
    return (
      <article
        onClick={onClick}
        className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-slate-300 transition-colors cursor-pointer"
      >
        <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
          <ProductVisual image={post.image} visualKind="photo" alt={post.title} />
        </div>
        <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="font-medium text-blue-700">{post.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{post.date}</span>
            </div>
            <h3 className="text-[15px] font-semibold text-slate-900 leading-snug mt-1.5 line-clamp-2">
              {post.title}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mt-1.5 line-clamp-2">
              {post.excerpt}
            </p>
          </div>
          <span className="text-xs font-medium text-slate-400">{post.readTime}</span>
        </div>
      </article>
    );
  }

  return (
    <article
      onClick={onClick}
      className="bg-white border border-slate-200 rounded-xl p-3 flex gap-3 hover:border-slate-300 transition-colors cursor-pointer"
    >
      <div className="w-24 h-24 sm:w-28 sm:h-24 rounded-lg overflow-hidden shrink-0 bg-slate-100">
        <ProductVisual image={post.image} visualKind="photo" alt={post.title} />
      </div>
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <span className="font-semibold text-blue-700">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{post.date}</span>
          </div>
          <h3 className="text-sm font-semibold text-slate-900 leading-snug mt-1 line-clamp-2">
            {post.title}
          </h3>
          <p className="text-xs text-slate-500 mt-1 line-clamp-1">{post.excerpt}</p>
        </div>
      </div>
    </article>
  );
}
