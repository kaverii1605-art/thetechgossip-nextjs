
"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import type { FormEvent } from "react";

import { getImageUrl } from "@/lib/imageUrl";

type NewsPost = {
  id: string | number;
  heading: string;
  subHeading?: string | null;
  slug: string;
  category: string;
  image?: string | null;
  content?: string;
  author?: string | null;
  createdAt?: string;
  published?: boolean;
};

type CategorySection = {
  title: string;
  categories: string[];
};

// --------------------------------------------------
// CATEGORY GROUPS
// --------------------------------------------------

const categorySections: CategorySection[] = [
  {
    title: "THETECHGOSSIP RADAR",
    categories: [
      "commerce-sales",
      "affiliate-marketing-management",
      "channel-partner-local-marketing",
      "conversational-intelligence",
      "demand-generation",
      "ecommerce",
      "retail-proximity-iot-marketing",
      "predictive-analytics",
      "content-experience",
      "chatbots-conversational-ai",
      "cm-webexperience",
      "customer-engagement",
      "content-marketing",
      "mobile-apps",
      "digital-asset-management",
      "email-marketing",
      "intreactive-content",
      "marketing-automation",
      "marketing-technology",
      "seo",
      "data-management",
      "audience-marketingdata",
      "business-customerintelligence",
      "customer-data-platform",
      "data-analytics",
      "dmp",
      "ipass-cloud-data-integration",
    ],
  },
  {
    title: "THETECHGOSSIP INSIGHTS",
    categories: [
      "marketing",
      "adtech",
      "digital-marketing",
      "digital-advertising",
      "display-programatic-advertising",
      "mobile-advertising",
      "mobile-marketing",
      "native-content-advertising",
      "ppc",
      "pr",
      "performane-marketing",
      "search-social-advertising",
      "video-advertising",
      "customer-experience",
      "social-realtionship",
      "abm",
      "advocacy-loyalty-referrals",
      "crm",
      "insurance",
      "customer-experience-service-success",
      "events-meetings-webinar",
      "influencers",
      "socialmeida-marketing",
      "market-intelligence",
      "banking",
      "payments",
      "security",
      "blockchain",
      "investments",
      "crowdfunding",
    ],
  },
  {
    title: "AI COMPASS",
    categories: [
      "ai",
      "machine-learning",
      "hr-technology",
      "advertising-promotion",
      "automation",
      "organization-development",
      "technology",
      "information-technology",
      "trend-based",
      "account-based-marketing",
      "privacy-regulations",
      "apps-for-business",
      "b2b-data",
      "behavioural-marketing",
      "brand-safety",
      "cyber-security",
      "platform",
      "whitepapers",
      "people-based-marketing",
      "content-advertising",
      "sales-analytics",
      "sales-automation-enablement",
      "social-commerce",
      "ebooks",
      "sass",
      "healthtech",
      "resources",
      "networking",
      "sourcing",
    ],
  },
];

// --------------------------------------------------
// CATEGORY DISPLAY LABELS
// --------------------------------------------------

const categoryLabels: Record<string, string> = {
  // Radar
  "commerce-sales": "Commerce & Sales",
  "affiliate-marketing-management": "Affiliate Marketing & Management",
  "channel-partner-local-marketing": "Channel, Partner & Local Marketing",
  "conversational-intelligence": "Conversational Intelligence",
  "demand-generation": "Demand Generation",
  ecommerce: "Ecommerce",
  "retail-proximity-iot-marketing": "Retail, Proximity & IoT Marketing",
  "predictive-analytics": "Predictive Analytics",
  "content-experience": "Content & Experience",
  "chatbots-conversational-ai": "Chatbots & Conversational AI",
  "cm-webexperience": "CMS & Web Experience Management",
  "customer-engagement": "Customer Engagement",
  "content-marketing": "Content Marketing",
  "mobile-apps": "Mobile Apps",
  "digital-asset-management": "Digital Asset Management",
  "email-marketing": "Email Marketing",
  "intreactive-content": "Interactive Content",
  "marketing-automation": "Marketing Automation",
  "marketing-technology": "Marketing Technology",
  seo: "SEO",
  "data-management": "Data Management",
  "audience-marketingdata": "Audience/Marketing Data & Data Enhancement",
  "business-customerintelligence": "Business/Customer Intelligence & Data Science",
  "customer-data-platform": "Customer Data Platform",
  "data-analytics": "Data Analytics",
  dmp: "DMP",
  "ipass-cloud-data-integration": "iPaaS, Cloud/Data Integration & Tag Management",

  // Insights
  marketing: "Advertising & Promotion",
  adtech: "Adtech",
  "digital-marketing": "Digital Marketing",
  "digital-advertising": "Digital Advertising",
  "display-programatic-advertising": "Display & Programmatic Advertising",
  "mobile-advertising": "Mobile Advertising",
  "mobile-marketing": "Mobile Marketing",
  "native-content-advertising": "Native/Content Advertising",
  ppc: "PPC",
  pr: "PR",
  "performane-marketing": "Performance Marketing",
  "search-social-advertising": "Search & Social Advertising",
  "video-advertising": "Video Advertising",
  "customer-experience": "Interviews",
  "social-realtionship": "Social & Relationships",
  abm: "ABM",
  "advocacy-loyalty-referrals": "Advocacy, Loyalty & Referrals",
  crm: "CRM",
  insurance: "Insurance",
  "customer-experience-service-success": "Customer Experience, Service & Success",
  "events-meetings-webinar": "Events, Meetings & Webinars",
  influencers: "Influencers",
  "socialmeida-marketing": "Social Media Marketing & Monitoring",
  "market-intelligence": "Market Intelligence",
  banking: "Banking",
  payments: "Payments",
  security: "Security",
  blockchain: "Blockchain",
  investments: "Investments",
  crowdfunding: "Crowdfunding",

  // AI Compass
  ai: "AI",
  "machine-learning": "Machine Learning",
  "hr-technology": "HR Technology",
  "advertising-promotion": "Advertising & Promotion",
  automation: "Automation",
  "organization-development": "Organization & Development",
  technology: "Technology",
  "information-technology": "Information Technology",
  "trend-based": "Trend Based",
  "account-based-marketing": "Account Based Marketing",
  "privacy-regulations": "Privacy and Regulations",
  "apps-for-business": "Apps for Business",
  "b2b-data": "B2B Data",
  "behavioural-marketing": "Behavioral Marketing",
  "brand-safety": "Brand Safety",
  "cyber-security": "Cyber Security",
  platform: "Platforms",
  whitepapers: "Whitepapers",
  "people-based-marketing": "People-Based Marketing",
  "content-advertising": "Content Advertising",
  "sales-analytics": "Sales Analytics",
  "sales-automation-enablement": "Sales Automation, Enablement & Intelligence",
  "social-commerce": "Social Commerce",
  ebooks: "Ebooks",
  sass: "Sass",
  healthtech: "Healthtech",
  resources: "Resources",
  networking: "Networking",
  sourcing: "Sourcing",
};

// --------------------------------------------------
// CATEGORY NORMALIZATION
// --------------------------------------------------

function normalizeCategory(value: string): string {
  const normalized = value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  // Match category labels and older spellings
  const aliases: Record<string, string> = {
    "commerce-and-sales": "commerce-sales",
    "affiliate-marketing-and-management": "affiliate-marketing-management",
    "channel-partner-and-local-marketing": "channel-partner-local-marketing",
    "retail-proximity-and-iot-marketing": "retail-proximity-iot-marketing",
    "cms-and-web-experience-management": "cm-webexperience",
    "interactive-content": "intreactive-content",
    "display-and-programmatic-advertising": "display-programatic-advertising",
    "performance-marketing": "performane-marketing",
    "search-and-social-advertising": "search-social-advertising",
    "whitepapers": "whitepapers",
    "platforms": "platform",
    "artificial-intelligence": "ai",
    "sales-automation-enablement-and-intelligence": "sales-automation-enablement",
  };

  return aliases[normalized] || normalized;
}

// --------------------------------------------------
// CATEGORY LABEL HELPER
// --------------------------------------------------

function getCategoryLabel(slug: string): string {
  return (
    categoryLabels[slug] ||
    slug.replace(/-/g, " ").replace(/\b\w/g, (letter) =>
      letter.toUpperCase()
    )
  );
}

// --------------------------------------------------
// CATEGORY PAGE
// --------------------------------------------------

export default function CategoryPage() {
  const params = useParams<{ slug: string }>();

  const categorySlug = normalizeCategory(
    decodeURIComponent(params.slug)
  );

  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search state
  const [searchInput, setSearchInput] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");

  // --------------------------------------------------
  // LOAD PUBLISHED POSTS
  // --------------------------------------------------

  useEffect(() => {
    async function loadPosts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/posts");

        if (!response.ok) {
          throw new Error("Unable to load news articles.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Unexpected response from the news API.");
        }

        setPosts(data);
      } catch (err) {
        console.error("Category news error:", err);
        setError("We couldn't load the news. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, []);

  // --------------------------------------------------
  // CURRENT CATEGORY ARTICLES
  // --------------------------------------------------

  const categoryPosts = useMemo(() => {
    return posts.filter((post) => {
      const postCategory = normalizeCategory(post.category || "");

      return (
        postCategory === categorySlug &&
        post.published !== false
      );
    });
  }, [posts, categorySlug]);

  // --------------------------------------------------
  // BUILD SIDEBAR CATEGORIES
  // --------------------------------------------------

  const allCategories = useMemo(() => {
    const knownCategories = new Set(
      categorySections.flatMap((section) => section.categories)
    );

    const databaseCategories = new Set<string>();

    posts.forEach((post) => {
      if (post.published !== false && post.category) {
        const slug = normalizeCategory(post.category);

        if (slug && !knownCategories.has(slug)) {
          databaseCategories.add(slug);
        }
      }
    });

    return {
      sections: categorySections,
      otherCategories: Array.from(databaseCategories).sort((a, b) =>
        getCategoryLabel(a).localeCompare(getCategoryLabel(b))
      ),
    };
  }, [posts]);

  // --------------------------------------------------
  // SEARCH ALL PUBLISHED ARTICLES
  // --------------------------------------------------

  const filteredPosts = useMemo(() => {
    const query = submittedQuery.trim().toLowerCase();

    if (!query) {
      return categoryPosts;
    }

    return posts.filter((post) => {
      if (post.published === false) return false;

      return (
        post.heading?.toLowerCase().includes(query) ||
        post.subHeading?.toLowerCase().includes(query) ||
        post.category?.toLowerCase().includes(query) ||
        post.content?.toLowerCase().includes(query)
      );
    });
  }, [posts, categoryPosts, submittedQuery]);

  const categoryTitle = getCategoryLabel(categorySlug);

  // --------------------------------------------------
  // SEARCH HANDLERS
  // --------------------------------------------------

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmittedQuery(searchInput.trim());
  }

  function clearSearch() {
    setSearchInput("");
    setSubmittedQuery("");
  }

  // --------------------------------------------------
  // PAGE UI
  // --------------------------------------------------

  return (
    <main className="min-h-screen bg-[#F5FAF9]">

      {/* CATEGORY HEADER */}
      <section className="border-b border-[#DCEAE8] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 py-12 md:flex-row md:items-end md:px-8 md:py-16">

          <div className="min-w-0">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#13A29D]">
              TheTechGossip
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#061C4A] md:text-5xl">
              {categoryTitle}
            </h1>

            <p className="mt-4 max-w-2xl leading-7 text-[#354052]">
              Explore the latest news, updates, and insights in{" "}
              {categoryTitle}.
            </p>

            {/* {!loading && !error && (
              <p className="mt-5 text-sm font-semibold text-slate-500">
                {filteredPosts.length}{" "}
                {filteredPosts.length === 1 ? "article" : "articles"}

                {submittedQuery && (
                  <span className="font-normal">
                    {" "}found for "{submittedQuery}"
                  </span>
                )}
              </p>
            )} */}
          </div>

          {/* SEARCH FORM */}
          <form
            onSubmit={handleSearch}
            className="w-full md:max-w-sm"
          >
            <label
              htmlFor="category-search"
              className="mb-2 block text-sm font-semibold text-[#061C4A]"
            >
              Search News
            </label>

            <div className="relative">
              <input
                id="category-search"
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search news, topics..."
                className="w-full rounded-xl border border-[#DCEAE8] bg-white py-3 pl-11 pr-11 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#13A29D] focus:ring-2 focus:ring-[#13A29D]/15"
              />

              <svg
                className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>

              {searchInput && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-[#13A29D]"
                >
                  ✕
                </button>
              )}
            </div>

            <button
              type="submit"
              className="mt-3 w-full rounded-xl bg-[#13A29D] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0B7774]"
            >
              Search 
            </button>

            <p className="mt-2 text-xs text-slate-400">
              Search headlines, topics and article content
            </p>
          </form>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-10 md:px-8 md:py-14 lg:grid-cols-[minmax(0,1fr)_300px]">

        {/* NEWS ARTICLES */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">

          {/* SEARCH RESULTS HEADING */}
          {submittedQuery && !loading && !error && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#13A29D]/20 bg-white p-4">
              <div>
                <p className="font-bold text-[#061C4A]">
                  Search results
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Results from all categories for "{submittedQuery}"
                </p>
              </div>

              <button
                type="button"
                onClick={clearSearch}
                className="text-sm font-bold text-[#0B7774] hover:underline"
              >
                Clear Search
              </button>
            </div>
          )}

          {/* LOADING */}
          {loading && (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-80 animate-pulse rounded-2xl border border-[#DCEAE8] bg-white"
                />
              ))}
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="rounded-2xl border border-red-200 bg-white p-8 text-center">
              <p className="text-red-600">{error}</p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 rounded-lg bg-[#061C4A] px-5 py-3 font-semibold text-white"
              >
                Try Again
              </button>
            </div>
          )}

          {/* ARTICLE CARDS */}
          {!loading && !error && filteredPosts.length > 0 && (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="group overflow-hidden rounded-2xl border border-[#DCEAE8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <Link
                    href={`/news/${post.slug}`}
                    className="block h-full"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                      {post.image ? (
                        <img
                          src={getImageUrl(post.image)}
                          alt={post.heading}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#E5F7F5] to-[#EDF6F5]">
                          <span className="text-4xl font-extrabold text-[#13A29D]">
                            TG
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <span className="inline-flex rounded-full bg-[#E5F7F5] px-3 py-1 text-xs font-bold text-[#0B7774]">
                        {getCategoryLabel(
                          normalizeCategory(post.category || "")
                        )}
                      </span>

                      <h2 className="mt-4 text-xl font-bold leading-snug text-[#061C4A] transition-colors group-hover:text-[#13A29D]">
                        {post.heading}
                      </h2>

                      {post.subHeading && (
                        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                          {post.subHeading}
                        </p>
                      )}

                      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                        <span className="text-xs text-slate-500">
                          {post.createdAt
                            ? new Date(post.createdAt).toLocaleDateString(
                                "en-IN",
                                {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                }
                              )
                            : "Latest News"}
                        </span>

                        <span className="text-sm font-bold text-[#0B7774]">
                          Read Article →
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}

          {/* NO ARTICLES */}
          {!loading && !error && filteredPosts.length === 0 && (
            <div className="rounded-2xl border border-[#DCEAE8] bg-white px-6 py-16 text-center">
              <div className="mb-4 text-4xl">
                {submittedQuery ? "🔎" : "📰"}
              </div>

              <h2 className="text-2xl font-bold text-[#061C4A]">
                {submittedQuery
                  ? "No matching articles found"
                  : "No articles yet"}
              </h2>

              <p className="mt-3 text-slate-600">
                {submittedQuery
                  ? `We couldn't find any articles matching "${submittedQuery}".`
                  : `There are currently no published articles in ${categoryTitle}.`}
              </p>

              {submittedQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="mt-6 rounded-lg bg-[#13A29D] px-5 py-3 font-semibold text-white transition hover:bg-[#0B7774]"
                >
                  Clear Search
                </button>
              )}

              {!submittedQuery && (
                <Link
                  href="/"
                  className="mt-6 inline-flex rounded-lg bg-[#13A29D] px-5 py-3 font-semibold text-white transition hover:bg-[#0B7774]"
                >
                  Explore Latest News
                </Link>
              )}
            </div>
          )}
        </div>

        {/* ALL CATEGORIES SIDEBAR */}
        <aside className="order-last h-fit rounded-2xl border border-[#DCEAE8] bg-white p-5 shadow-sm lg:order-none lg:col-start-2 lg:row-start-1">

          <div className="border-b-2 border-[#13A29D] pb-3">
            <h2 className="text-lg font-extrabold text-[#061C4A]">
              All Categories
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Explore news by category
            </p>
          </div>

          {loading ? (
            <div className="space-y-4 py-5">
              {[1, 2, 3, 4, 5].map((item) => (
                <div
                  key={item}
                  className="h-5 animate-pulse rounded bg-slate-100"
                />
              ))}
            </div>
          ) : (
            <div className="mt-4 max-h-[750px] space-y-6 overflow-y-auto pr-2">

              {allCategories.sections.map((section) => (
                <div key={section.title}>
                  <h3 className="mb-2 border-b border-slate-200 pb-2 text-xs font-extrabold tracking-wider text-[#13A29D]">
                    {section.title}
                  </h3>

                  <div>
                    {section.categories.map((slug, index) => {
                      const isActive = slug === categorySlug;

                      return (
                        <Link
                          key={`${section.title}-${slug}-${index}`}
                          href={`/category/${slug}`}
                          aria-current={isActive ? "page" : undefined}
                          className={`flex items-center gap-2 border-b border-slate-100 px-2 py-2.5 text-sm font-semibold transition ${
                            isActive
                              ? "rounded-md bg-[#E5F7F5] text-[#0B7774]"
                              : "text-[#354052] hover:bg-[#F5FAF9] hover:text-[#13A29D]"
                          }`}
                        >
                          <span className="text-[#13A29D]">
                            ›
                          </span>

                          <span>
                            {getCategoryLabel(slug)}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* OTHER DATABASE CATEGORIES */}
              {allCategories.otherCategories.length > 0 && (
                <div>
                  <h3 className="mb-2 border-b border-slate-200 pb-2 text-xs font-extrabold tracking-wider text-[#13A29D]">
                    OTHER CATEGORIES
                  </h3>

                  {allCategories.otherCategories.map((slug) => {
                    const isActive = slug === categorySlug;

                    return (
                      <Link
                        key={slug}
                        href={`/category/${slug}`}
                        className={`flex items-center gap-2 border-b border-slate-100 px-2 py-2.5 text-sm font-semibold transition ${
                          isActive
                            ? "rounded-md bg-[#E5F7F5] text-[#0B7774]"
                            : "text-[#354052] hover:bg-[#F5FAF9] hover:text-[#13A29D]"
                        }`}
                      >
                        <span className="text-[#13A29D]">
                          ›
                        </span>

                        <span>
                          {getCategoryLabel(slug)}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </aside>

      </section>
    </main>
  );
}
