
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getImageUrl } from "@/lib/imageUrl";

type Post = {
  id: number;
  heading: string;
  subHeading?: string | null;
  category: string;
  image?: string | null;
  content: string;
  slug: string;
  createdAt: string;
};

const FEATURED_COUNT = 3;

// Update these category values to match the categories in your Add News form.
const categoryGroups = [
  {
    title: "TheTechGossip Radar",
    description:
      "Explore the latest developments in advertising, marketing, commerce and sales.",
    color: "#078B8D",
    categories: [
      "advertising-and-promotion",
      "adtech",
      "digital-marketing",
      "digital-advertising",
      "display-and-programmatic-advertising",
      "mobile-advertising",
      "mobile-marketing",
      "native-content-advertising",
      "ppc",
      "pr",
      "performance-marketing",
      "search-and-social-advertising",
      "video-advertising",
      "commerce-and-sales",
      "affiliate-marketing-and-management",
      "channel-partner-and-local-marketing",
      "demand-generation",
      "ecommerce",
      "retail-proximity-and-iot-marketing",
      "sales-automation-enablement-and-intelligence",
    ],
  },
  {
    title: "TheTechGossip Insights",
    description:
      "Discover ideas and updates shaping customer experience, content and engagement.",
    color: "#285174",
    categories: [
      "content-and-experience",
      "chat",
      "customer-experience",
      "customer-engagement",
      "crm",
      "conversational-intelligence",
      "interactive-content",
      "chatbots",
    ],
  },
  {
    title: "AI Compass",
    description:
      "Stay informed about artificial intelligence and emerging technologies.",
    color: "#7356A5",
    categories: [
      "artificial-intelligence",
      "ai",
      "generative-ai",
      "machine-learning",
      "deep-learning",
      "robotics",
    ],
  },
];

function normalizeCategory(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function prettifyCategory(value: string) {
  return value
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getExcerpt(post: Post, length = 150) {
  if (post.subHeading) return post.subHeading;

  const text = (post.content || "").replace(/\s+/g, " ").trim();

  return text.length > length
    ? `${text.slice(0, length).trim()}…`
    : text;
}

function NewsCard({ post }: { post: Post }) {
  const summary = getExcerpt(post);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link
        href={`/news/${post.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-gray-100"
      >
        {post.image ? (
          <img
            src={getImageUrl(post.image)}
            alt={post.heading}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-400">
            No image available
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <span className="mb-3 inline-block max-w-full self-start truncate rounded-full bg-[#e6f5f4] px-3 py-1 text-xs font-semibold text-[#087f80]">
          {prettifyCategory(post.category)}
        </span>

        <Link href={`/news/${post.slug}`}>
          <h3 className="line-clamp-3 text-lg font-bold leading-snug text-[#172A3A] transition-colors group-hover:text-[#078B8D]">
            {post.heading}
          </h3>
        </Link>

        {summary && (
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-600">
            {summary}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="text-xs text-gray-400">
            {formatDate(post.createdAt)}
          </span>

          <Link
            href={`/news/${post.slug}`}
            className="shrink-0 text-sm font-semibold text-[#078B8D] hover:text-[#172A3A]"
          >
            Read More →
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function NewsSection() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch("/api/posts");

        if (!response.ok) {
          throw new Error("Failed to fetch news");
        }

        const data: Post[] = await response.json();

        setPosts(data);
      } catch (error) {
        console.error("Error loading homepage news:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-[380px] animate-pulse rounded-xl bg-gray-200"
            />
          ))}
        </div>
      </section>
    );
  }

  if (posts.length === 0) {
    return null;
  }

  // The first three posts are already displayed in Hero.tsx.
  const latestPosts = posts.slice(FEATURED_COUNT, FEATURED_COUNT + 6);

  return (
    <>
      {/* LATEST NEWS */}
      {latestPosts.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-14 md:py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-gray-200 pb-5">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#078B8D]">
                Stay Updated
              </p>

              <h2 className="text-2xl font-bold text-[#172A3A] md:text-3xl">
                Latest Technology News
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                The stories and developments shaping the technology industry.
              </p>
            </div>

            <Link
              href="/news"
              className="font-semibold text-[#078B8D] transition hover:text-[#172A3A]"
            >
              Explore All News →
            </Link>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post) => (
              <NewsCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* CATEGORY SECTIONS */}
      {categoryGroups.map((group) => {
        const categoryPosts = posts
          .filter((post) =>
            group.categories.includes(normalizeCategory(post.category))
          )
          .slice(0, 3);

        if (categoryPosts.length === 0) return null;

        return (
          <section
            key={group.title}
            className="border-t border-gray-100 bg-[#F7FAFC] py-14 md:py-16"
          >
            <div className="mx-auto max-w-7xl px-5">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div
                    className="mb-3 h-1 w-14 rounded-full"
                    style={{ backgroundColor: group.color }}
                  />

                  <h2 className="text-2xl font-bold text-[#172A3A] md:text-3xl">
                    {group.title}
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    {group.description}
                  </p>
                </div>

                <Link
                  href="/news"
                  className="font-semibold text-[#078B8D] transition hover:text-[#172A3A]"
                >
                  View All →
                </Link>
              </div>

              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {categoryPosts.map((post) => (
                  <NewsCard key={post.id} post={post} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* NEWSLETTER / CLOSING BANNER */}
      <section className="px-5 py-14 md:py-16">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#172A3A] px-6 py-12 text-center sm:px-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#42C5C5]">
            TheTechGossip
          </p>

          <h2 className="text-2xl font-bold text-white md:text-4xl">
            Stay Ahead of What&apos;s Next
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-300 md:text-base">
            Explore the latest technology, artificial intelligence,
            marketing and business developments.
          </p>

          <Link
            href="/news"
            className="mt-7 inline-flex rounded-lg bg-[#078B8D] px-7 py-3 font-semibold text-white transition hover:bg-[#066F72]"
          >
            Explore Latest News
          </Link>
        </div>
      </section>
    </>
  );
}
