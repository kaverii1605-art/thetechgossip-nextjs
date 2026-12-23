
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getImageUrl } from "@/lib/imageUrl";

type Post = {
  id: number;
  heading: string;
  subHeading?: string | null;
  category: string;
  image?: string | null;
  content?: string | null;
  slug: string;
  createdAt: string;
  publishedAt: string;
  author?: string | null;
  postType: string;
};

type Resource = {
  title: string;
  href: string;
  image: string | null;
};

// TheTechGossip brand colors
const COLORS = {
  navy: "#061C4A",
  darkTealBlue: "#07547A",
  teal: "#13A29D",
  turquoise: "#0BC6B5",
  white: "#FFFFFF",
  lightTeal: "#E5F7F5",
  softBackground: "#F5FAF9",
  paleTeal: "#D5F1EE",
};

function categoryName(value: string) {
  return value.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function dateLabel(value: string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function excerpt(post: Post, max = 150) {
  const value = (post.subHeading || post.content || "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();

  return value.length > max
    ? `${value.slice(0, max).trim()}…`
    : value;
}

function SectionTitle({
  title,
  subtitle,
  href = "/news",
  compact = false,
}: {
  title: string;
  subtitle?: string;
  href?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#D5F1EE] ${
        compact ? "pb-3" : "pb-4"
      }`}
    >
      <div>
        <h2
          className={`${
            compact ? "text-xl md:text-2xl" : "text-2xl md:text-3xl"
          } font-extrabold tracking-tight text-[#061C4A]`}
        >
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-sm text-[#52677B] md:text-base">
            {subtitle}
          </p>
        )}

        <span className="mt-3 block h-[4px] w-20 rounded-full bg-[#0BC6B5]" />
      </div>

      <Link
        href={href}
        className="inline-flex items-center gap-3 rounded-sm bg-[#07547A] px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-white transition-colors hover:bg-[#13A29D]"
      >
        View All <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

function ImageFrame({
  post,
  className = "",
}: {
  post: Post;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-[#E5F7F5] ${className}`}
    >
      {post.image ? (
        <img
          src={getImageUrl(post.image)}
          alt={post.heading}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
      ) : (
        <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#E5F7F5] to-[#D5F1EE] text-3xl font-black text-[#07547A]">
          TG
        </div>
      )}
    </div>
  );
}

function ArticleCard({
  post,
  horizontal = false,
}: {
  post: Post;
  horizontal?: boolean;
}) {
  return (
    <article
      className={`group min-w-0 ${
        horizontal ? "grid grid-cols-[112px_minmax(0,1fr)] gap-4" : ""
      }`}
    >
      <Link href={`/news/${post.slug}`} className="block overflow-hidden">
        <ImageFrame
          post={post}
          className={horizontal ? "aspect-square" : "aspect-[16/10]"}
        />
      </Link>

      <div className={horizontal ? "min-w-0 py-1" : "pt-4"}>
        <Link
          href={`/news?category=${encodeURIComponent(post.category)}`}
          className="text-[11px] font-extrabold uppercase tracking-wider text-[#13A29D] transition-colors hover:text-[#07547A]"
        >
          {categoryName(post.category)}
        </Link>

        <Link href={`/news/${post.slug}`} className="block">
          <h3 className="mt-2 line-clamp-3 text-base font-extrabold leading-snug text-[#061C4A] transition-colors group-hover:text-[#13A29D] md:text-lg">
            {post.heading}
          </h3>
        </Link>

        {!horizontal && (
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#52677B]">
            {excerpt(post, 120)}
          </p>
        )}

        <p className="mt-3 text-xs font-medium text-[#8193A3]">
          {post.author ? `By ${post.author}  ·  ` : ""}
          {dateLabel(post.publishedAt || post.createdAt)}
        </p>
      </div>
    </article>
  );
}

function ResourceSidebar() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loadingResources, setLoadingResources] = useState(true);

  useEffect(() => {
    let active = true;

    fetch("/api/resources", { cache: "no-store" })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load resources");
        }

        return response.json();
      })
      .then((data: Resource[]) => {
        if (active) {
          setResources(Array.isArray(data) ? data.slice(0, 4) : []);
        }
      })
      .catch((error) => {
        console.error("Resources loading error:", error);
      })
      .finally(() => {
        if (active) {
          setLoadingResources(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <aside className="min-w-0 border-l border-[#D5F1EE] pl-0 lg:pl-8">
      <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#D5F1EE] pb-4">
        <div>
          <h2 className="text-2xl font-extrabold text-[#061C4A]">
            Resources
          </h2>

          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8193A3]">
            Executive Intelligence
          </p>

          <span className="mt-3 block h-[3px] w-12 rounded-full bg-[#0BC6B5]" />
        </div>

        <Link
          href="/resources"
          className="rounded-sm bg-[#07547A] px-4 py-3 text-xs font-extrabold text-white transition-colors hover:bg-[#13A29D]"
        >
          VIEW ALL
        </Link>
      </div>

      {loadingResources ? (
        <div className="space-y-5">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="animate-pulse">
              <div className="aspect-[16/8] bg-[#E5F7F5]" />
              <div className="mt-3 h-4 w-3/4 bg-[#D5F1EE]" />
              <div className="mt-2 h-3 w-1/2 bg-[#E5F7F5]" />
            </div>
          ))}
        </div>
      ) : resources.length > 0 ? (
        <div className="space-y-6">
          {resources.map((resource) => (
            <a
              href={resource.href}
              key={resource.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="aspect-[16/8] overflow-hidden border border-[#D5F1EE] bg-[#E5F7F5]">
                {resource.image ? (
                  <img
                    src={resource.image}
                    alt={resource.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#E5F7F5] to-[#D5F1EE] text-lg font-bold text-[#07547A]">
                    TheTechGossip
                  </div>
                )}
              </div>

              <h3 className="mt-3 text-base font-extrabold leading-snug text-[#061C4A] transition-colors group-hover:text-[#13A29D]">
                {resource.title}
              </h3>
            </a>
          ))}
        </div>
      ) : (
        <p className="py-6 text-sm text-[#52677B]">
          No resources available.
        </p>
      )}
    </aside>
  );
}

export default function EditorialHomepage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    fetch("/api/posts", { cache: "no-store" })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load news articles");
        }

        return response.json();
      })
      .then((data: Post[]) => {
        if (active) {
          setPosts(Array.isArray(data) ? data : []);
        }
      })
      .catch((error) => console.error("Homepage articles:", error))
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const groups = useMemo(() => {
    const isArticle = (post: Post) =>
      post.postType?.trim().toLowerCase() === "article";

    const newsPosts = posts.filter(
      (post) =>
        !isArticle(post) &&
        post.postType?.trim().toLowerCase() === "news"
    );

    const articlePosts = posts.filter(isArticle);

    const findGroup = (source: Post[], terms: string[]) =>
      source.filter((post) =>
        terms.some((term) =>
          `${post.category} ${post.heading}`
            .toLowerCase()
            .includes(term)
        )
      );

    const press = findGroup(newsPosts, [
      "press-release",
      "press release",
    ]);

    const interviews = findGroup(newsPosts, ["interview"]);

    const blog = findGroup(newsPosts, ["blog"]);

    const insight = findGroup(newsPosts, [
      "insight",
      "analysis",
      "trend",
      "technology",
    ]);

    const latestNewsByUploadDate = [...newsPosts].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    );

    return {
      news: newsPosts,
      articles: articlePosts,
      latest: latestNewsByUploadDate,
      moreArticles: articlePosts.slice(3, 7),
      daily: insight.slice(0, 4),
      blogs: blog.slice(0, 3),
      press: press.slice(0, 3),
      interviews: interviews.slice(0, 3),
    };
  }, [posts]);

  const featured = groups.news[0];

  return (
    <main className="min-h-screen bg-[#F5FAF9] text-[#061C4A]">
      <div className="mx-auto max-w-[1740px] px-5 py-8 md:px-8 md:py-12">
        {loading ? (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(300px,0.95fr)]">
            <div className="h-[460px] animate-pulse bg-[#E5F7F5]" />
            <div className="h-[460px] animate-pulse bg-[#E5F7F5]" />
          </div>
        ) : featured ? (
          <section className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(300px,0.95fr)]">
           
           <div className="min-w-0">

  {/* Featured News Heading */}
  <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#D5F1EE] pb-4">
    <div>
      <h2 className="text-2xl font-extrabold text-[#061C4A]">
        Featured News
      </h2>

      <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8193A3]">
        Top Technology & Business Stories
      </p>

      <span className="mt-3 block h-[3px] w-12 rounded-full bg-[#0BC6B5]" />
    </div>

    <Link
      href="/news"
      className="rounded-sm bg-[#07547A] px-4 py-3 text-xs font-extrabold text-white transition-colors hover:bg-[#13A29D]"
    >
      VIEW ALL
    </Link>
  </div>

  {/* Existing Featured News Card */}
  <article className="group grid min-w-0 overflow-hidden border border-[#D5F1EE] bg-white shadow-sm md:grid-cols-2">
           <Link
                  href={`/news/${featured.slug}`}
                  className="block min-h-[270px] md:min-h-[430px]"
                >
                  <ImageFrame
                    post={featured}
                    className="h-full min-h-[270px] md:min-h-[430px]"
                  />
                </Link>

                <div className="flex min-w-0 flex-col justify-center p-6 md:p-9 lg:p-11">
                  <Link
                    href={`/news?category=${encodeURIComponent(featured.category)}`}
                    className="mb-5 inline-flex w-fit items-center gap-2 text-sm font-bold text-[#13A29D] transition-colors hover:text-[#07547A]"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-sm bg-[#E5F7F5] text-[#07547A]">
                      ▤
                    </span>
                    {categoryName(featured.category)}
                  </Link>

                  <Link href={`/news/${featured.slug}`}>
                    <h1 className="text-3xl font-black leading-[1.12] tracking-tight text-[#061C4A] transition-colors group-hover:text-[#13A29D] md:text-4xl">
                      {featured.heading}
                    </h1>
                  </Link>

                  <p className="mt-5 line-clamp-3 text-base leading-7 text-[#52677B]">
                    {excerpt(featured, 190)}
                  </p>

                  <p className="mt-8 text-sm text-[#52677B]">
                    By {featured.author || "Admin"}
                    <span className="mx-2 text-[#B8C9D0]">|</span>
                    {dateLabel(featured.publishedAt || featured.createdAt)}
                  </p>

                  <Link
                    href={`/news/${featured.slug}`}
                    className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-[#07547A] transition-colors hover:text-[#13A29D]"
                  >
                    Read Full Story <span>→</span>
                  </Link>
                </div>
              </article>

              <div className="mt-16">
                <SectionTitle
                  title="More Latest News"
                  subtitle="The latest updates from across technology and business"
                />

                {groups.latest.length > 0 ? (
                  <div className="news-marquee overflow-hidden">
                    <div className="news-marquee-track flex w-max gap-7">
                      {[...groups.latest, ...groups.latest].map(
                        (post, index) => (
                          <div
                            key={`${post.id}-${index}`}
                            className="w-[280px] shrink-0 sm:w-[320px]"
                            aria-hidden={index >= groups.latest.length}
                          >
                            <ArticleCard post={post} />
                          </div>
                        )
                      )}
                    </div>
                  </div>
                ) : (
                  <p className="py-8 text-sm text-[#52677B]">
                    No news available yet.
                  </p>
                )}
              </div>
            </div>

            <div className="min-w-0 lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:overscroll-contain">
              <ResourceSidebar />
            </div>
          </section>
        ) : (
          <div className="border border-[#D5F1EE] bg-white px-6 py-16 text-center">
            <h1 className="text-2xl font-bold text-[#061C4A]">
              Welcome to TheTechGossip
            </h1>
            <p className="mt-2 text-[#52677B]">
              The latest stories will appear here when published.
            </p>
          </div>
        )}

        {!loading && (
          <section className="mt-20">
            <SectionTitle
              title="Articles"
              subtitle="Explainers, trends, stats & takeaways"
              href="/articles"
            />

            {groups.articles.length > 0 ? (
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
                {groups.articles.slice(0, 4).map((post) => (
                  <ArticleCard
                    key={`article-${post.id}`}
                    post={post}
                  />
                ))}
              </div>
            ) : (
              <p className="py-8 text-sm text-[#52677B]">
                No articles available yet.
              </p>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
