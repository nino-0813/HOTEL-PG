import type { NewsArticle } from '@/lib/news';
import { formatNewsDate } from '@/lib/news';
import NewsImage from './NewsImage';

// compact: トップページ用。スマホでは画像・文字を約半分に縮め、md以上は通常サイズに戻す
export default function NewsCard({ article, compact = false }: { article: NewsArticle; compact?: boolean }) {
  return <article>
    <a href={`/news/${article.slug}`} className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-textMain">
      <NewsImage src={article.image} compact={compact} />
      <div className={compact ? 'mt-2 flex flex-wrap items-center gap-1.5 text-textLight md:mt-5 md:gap-3' : 'mt-5 flex flex-wrap items-center gap-3 text-textLight'}>
        <time dateTime={article.date} className={compact ? 'font-body text-[11px] tracking-wider md:text-sm' : 'font-body text-sm tracking-wider'}>{formatNewsDate(article.date)}</time>
        <span className={compact ? 'border border-divider px-1.5 py-0.5 text-[10px] md:px-2 md:py-1 md:text-xs' : 'border border-divider px-2 py-1 text-xs'}>{article.category}</span>
      </div>
      <h3 className={`${compact ? 'mt-1.5 line-clamp-2 text-[13px] leading-snug md:mt-3 md:line-clamp-none md:text-lg md:leading-relaxed' : 'mt-3 text-lg leading-relaxed'} font-serif tracking-wider text-textMain group-hover:underline underline-offset-4`}>{article.title}</h3>
    </a>
    <div className={compact ? 'mt-1 hidden flex-wrap gap-x-3 text-xs text-textLight md:mt-3 md:flex' : 'mt-3 flex flex-wrap gap-x-3 text-xs text-textLight'}>
      {article.tags.map(tag => <a key={tag} href={`/news?tag=${encodeURIComponent(tag)}`} className="inline-flex min-h-11 items-center hover:underline">#{tag}</a>)}
      {article.sample && <span className="inline-flex min-h-11 items-center">サンプル</span>}
    </div>
  </article>;
}
