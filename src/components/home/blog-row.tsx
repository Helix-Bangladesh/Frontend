import Link from "next/link";
import { formatBlogDate } from "@/components/blog/blog-post-card";
import { ProductImage } from "@/components/common/product-image";
import { SectionBoxHeader } from "@/components/home/section-box-header";
import { ViewAllLink } from "@/components/home/view-all-link";
import { HelixMark } from "@/components/layout/helix-logo";
import { getPublishedBlogPosts } from "@/lib/blog";
import type { BlogPostSummary } from "@/types/blog";

/** One horizontally scrollable article card, following boAt's image-first blog layout. */
function BlogRailCard({ post }: { post: BlogPostSummary }) {
  const date = formatBlogDate(post.publishedAt ?? post.createdAt);

  return (
    <article className="group w-[80vw] shrink-0 snap-start lg:w-[32%]">
      <Link
        href={`/blog/${post.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-[10px] border border-[#e8e5df] bg-[#fafafa] no-underline shadow-[0_2px_10px_rgba(15,17,22,0.025)] transition-[border-color,box-shadow] duration-300 ease-out hover:border-[#d6d6d2] hover:shadow-[0_12px_28px_rgba(15,17,22,0.09)]"
      >
        <span className="relative block aspect-[600/304] w-full shrink-0 overflow-hidden bg-[#f3f1ed]">
          {post.coverImage ? (
            <ProductImage
              src={post.coverImage}
              alt=""
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              sizes="(max-width: 1023px) 80vw, 32vw"
            />
          ) : (
            <span aria-hidden="true" className="flex h-full w-full items-center justify-center bg-[#fff3df]">
              <HelixMark className="h-10 w-auto" />
            </span>
          )}
        </span>

        <span className="flex flex-1 flex-col px-3 pb-3 pt-[11px]">
          <h3 className="line-clamp-2 h-10 font-sans text-[16px] font-[700] leading-[20px] tracking-[-0.025em] text-ink transition-colors duration-200 group-hover:text-accent">
            {post.title}
          </h3>

          <span className="mt-auto flex items-center justify-between gap-3 pt-[22px]">
            {date ? (
              <span className="whitespace-nowrap text-[12px] font-medium leading-none text-ink-muted">{date}</span>
            ) : (
              <span />
            )}
            <span
              className="min-w-0 truncate text-right text-[12px] font-[700] leading-none text-accent"
              title={post.category}
            >
              {post.category}
            </span>
          </span>
        </span>
      </Link>
    </article>
  );
}

/** Latest articles from the admin. Hidden until at least one is published. */
export async function BlogRow() {
  const posts = (await getPublishedBlogPosts()).slice(0, 6);
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="home-blog-heading" className="mx-auto mb-[25px] max-w-[1440px]">
      <div className="px-4 sm:px-6 lg:px-12">
        <SectionBoxHeader id="home-blog-heading" title="Read Blogs" action={<ViewAllLink href="/blog" />} />
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Latest blog articles"
        tabIndex={0}
        data-swipe-ignore="true"
        className="flex snap-x snap-mandatory scroll-pl-4 gap-5 overflow-x-auto overflow-y-hidden overscroll-x-contain px-4 pb-2 outline-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:scroll-pl-6 sm:px-6 lg:scroll-pl-12 lg:gap-[30px] lg:px-12"
      >
        {posts.map((post) => (
          <BlogRailCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
