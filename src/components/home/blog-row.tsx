import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BlogPostCard, formatBlogDate } from "@/components/blog/blog-post-card";
import { ProductImage } from "@/components/common/product-image";
import { HelixMark } from "@/components/layout/helix-logo";
import { Section } from "@/components/home/section";
import { getPublishedBlogPosts } from "@/lib/blog";
import type { BlogPostSummary } from "@/types/blog";

/** One scan-friendly article row for phones: thumbnail, category, date and a two-line title. */
function CompactBlogRow({ post }: { post: BlogPostSummary }) {
  const date = formatBlogDate(post.publishedAt ?? post.createdAt);

  return (
    <article>
      <Link
        href={`/blog/${post.slug}`}
        className="group flex items-center gap-3 p-3 no-underline transition-colors hover:bg-[#fbfaf8] active:bg-surface-warm"
      >
        <span className="relative block h-[72px] w-[88px] shrink-0 overflow-hidden rounded-[10px] bg-[#fff3df] min-[380px]:h-[76px] min-[380px]:w-[104px]">
          {post.coverImage ? (
            <ProductImage
              src={post.coverImage}
              alt=""
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 379px) 88px, 104px"
            />
          ) : (
            <span aria-hidden="true" className="flex h-full w-full items-center justify-center">
              <HelixMark className="h-8 w-auto" />
            </span>
          )}
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex flex-col items-start gap-0.5 text-[10px] leading-[1.3] text-ink/45">
            <span className="font-semibold uppercase tracking-[0.12em] text-accent">{post.category}</span>
            {date ? <span>{date}</span> : null}
          </span>
          <span className="mt-1.5 line-clamp-3 block font-sans text-[14px] font-semibold leading-[1.35] tracking-[-0.01em] text-ink transition-colors group-hover:text-[#2c5cf2] min-[380px]:line-clamp-2">
            {post.title}
          </span>
        </span>

        <ChevronRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-ink/25 transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:text-[#2c5cf2]"
        />
      </Link>
    </article>
  );
}

/** Latest articles from the admin. Hidden until at least one is published. */
export async function BlogRow() {
  const posts = (await getPublishedBlogPosts()).slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <Section title="Read Blogs" titleClassName="mb-4 text-lg sm:mb-8 sm:text-xl md:text-2xl lg:mb-10">
      <div className="divide-y divide-[#efede9] overflow-hidden rounded-[14px] border border-[#e8e5df] bg-white shadow-[0_2px_10px_rgba(15,17,22,0.025)] sm:hidden">
        {posts.map((post) => (
          <CompactBlogRow key={post.slug} post={post} />
        ))}
      </div>

      <div className="hidden gap-4 sm:grid sm:grid-cols-3">
        {posts.map((post) => (
          <BlogPostCard key={post.slug} post={post} />
        ))}
      </div>

      <div className="mt-4 text-center sm:mt-6">
        <Link href="/blog" className="inline-block rounded-md bg-[#f2a93b] px-6 py-2.5 text-sm font-semibold text-ink no-underline">
          Read All Blogs
        </Link>
      </div>
    </Section>
  );
}
