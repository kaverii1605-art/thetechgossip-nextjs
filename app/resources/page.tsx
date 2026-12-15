
import fs from "node:fs/promises";
import path from "node:path";
import Link from "next/link";

type Resource = {
  title: string;
  href: string;
  image: string | null;
};

const publicDir = path.join(process.cwd(), "public");

async function findLandingPages(
  directory: string
): Promise<Resource[]> {
  let entries;

  try {
    entries = await fs.readdir(directory, {
      withFileTypes: true,
    });
  } catch {
    return [];
  }

  const resources: Resource[] = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      resources.push(...(await findLandingPages(fullPath)));
      continue;
    }

    if (
      !entry.isFile() ||
      entry.name.toLowerCase() !== "index.html"
    ) {
      continue;
    }

    let html: string;

    try {
      html = await fs.readFile(fullPath, "utf8");
    } catch {
      continue;
    }

    const folder = path.dirname(fullPath);

    const getMeta = (key: string) => {
      const tags = html.match(/<meta\b[^>]*>/gi) ?? [];

      for (const tag of tags) {
        const name =
          tag.match(/\bname\s*=\s*["']([^"']+)["']/i)?.[1] ??
          tag.match(/\bproperty\s*=\s*["']([^"']+)["']/i)?.[1];

        const content = tag.match(
          /\bcontent\s*=\s*["']([^"']+)["']/i
        )?.[1];

        if (
          name?.toLowerCase() === key.toLowerCase() &&
          content
        ) {
          return content.trim();
        }
      }

      return "";
    };

    const titleMatch = html.match(
      /<title\b[^>]*>([\s\S]*?)<\/title>/i
    );

    const title =
      getMeta("resource-title") ||
      getMeta("og:title") ||
      titleMatch?.[1]?.replace(/<[^>]*>/g, "").trim() ||
      path.basename(folder);

    const getAttribute = (
      tag: string,
      attribute: string
    ) => {
      const escapedAttribute = attribute.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      const match = tag.match(
        new RegExp(
          `\\b${escapedAttribute}\\s*=\\s*["']([^"']+)["']`,
          "i"
        )
      );

      return match?.[1]?.trim() || "";
    };

    const imageTags = html.match(/<img\b[^>]*>/gi) ?? [];

    const mainBanner = imageTags.find((tag) => {
      const className = getAttribute(tag, "class");
      const id = getAttribute(tag, "id");
      const src = getAttribute(tag, "src");
      const alt = getAttribute(tag, "alt");

      return /banner|hero/i.test(
        `${className} ${id} ${src} ${alt}`
      );
    });

    const resourceImage = getMeta("resource-image");
    const ogImage = getMeta("og:image");

    const fallbackImage = imageTags.find((tag) => {
      const src = getAttribute(tag, "src");
      const alt = getAttribute(tag, "alt");
      const className = getAttribute(tag, "class");
      const id = getAttribute(tag, "id");

      return (
        src &&
        !/logo|icon|favicon/i.test(
          `${src} ${alt} ${className} ${id}`
        )
      );
    });

    const firstImage = imageTags[0];

    const backgroundMatch = html.match(
      /background(?:-image)?\s*:\s*url\(\s*["']?([^"')]+)["']?\s*\)/i
    );

    const imageValue =
      (mainBanner ? getAttribute(mainBanner, "src") : "") ||
      resourceImage ||
      ogImage ||
      (fallbackImage ? getAttribute(fallbackImage, "src") : "") ||
      (firstImage ? getAttribute(firstImage, "src") : "") ||
      backgroundMatch?.[1]?.trim() ||
      "";

    let image: string | null = null;

    if (imageValue) {
      if (/^https?:\/\//i.test(imageValue)) {
        image = imageValue;
      } else if (
        imageValue.startsWith("/") &&
        !imageValue.startsWith("//")
      ) {
        image = imageValue;
      } else if (!imageValue.startsWith("data:")) {
        const cleanPath = imageValue.split(/[?#]/)[0];
        const imagePath = path.resolve(folder, cleanPath);

        const relativeImagePath = path.relative(
          publicDir,
          imagePath
        );

        if (
          relativeImagePath &&
          !relativeImagePath.startsWith("..") &&
          !path.isAbsolute(relativeImagePath)
        ) {
          try {
            await fs.access(imagePath);

            image =
              "/" +
              relativeImagePath
                .split(path.sep)
                .map(encodeURIComponent)
                .join("/");
          } catch {
            image = null;
          }
        }
      }
    }

    const relativePath = path
      .relative(publicDir, fullPath)
      .split(path.sep)
      .map(encodeURIComponent)
      .join("/");

    resources.push({
      title,
      href: `/${relativePath}`,
      image,
    });
  }

  return resources;
}

export default async function ResourcesPage() {
  const resources = (
    await findLandingPages(publicDir)
  ).sort((a, b) => a.title.localeCompare(b.title));

  return (
    <main className="min-h-screen bg-white text-[#172A3A]">

      {/* EDITORIAL HERO */}
      {/* <section className="border-b border-[#E7EDF3] bg-[#F2F7FC]">
        <div className="mx-auto max-w-[1280px] px-5 py-5 md:px-10 md:py-10">

          <div className="grid items-end gap-8 md:grid-cols-2">

            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[4px] text-[#087BC1]">
                TheTechGossip / Resources
              </p>

              <h1 className="max-w-xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#102B50] md:text-6xl">
                Knowledge that
                <span className="block text-[#087BC1]">
                  moves business forward.
                </span>
              </h1>
            </div>

            <div className="md:pb-2">
              <p className="max-w-lg text-base leading-8 text-[#64748B] md:text-lg">
                Discover valuable resources, practical insights and
                information covering technology, marketing and
                digital business.
              </p>

              <div className="mt-6 flex items-center gap-4">
                <span className="h-[2px] w-10 bg-[#087BC1]" />
                <span className="text-sm font-semibold text-[#102B50]">
                  Explore our collection
                </span>
              </div>
            </div>

          </div>

        </div>
      </section> */}

      {/* RESOURCE COLLECTION */}
      <section className="mx-auto max-w-[1280px] px-5 py-7 md:px-10 md:py-10">

        {/* SECTION HEADER */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5 border-b border-[#E5EAF0] pb-6">

          <div>
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#087BC1]">
              Browse & Discover
            </p>

            <h2 className="mt-3 text-2xl font-bold text-[#102B50] md:text-3xl">
              Latest Resources
            </h2>
          </div>

          <p className="text-sm font-medium text-[#64748B]">
            {resources.length} resources
          </p>

        </div>

        {resources.length > 0 ? (

          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">

            {resources.map((resource, index) => (

              <Link
                key={resource.href}
                href={resource.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group block ${
                  index === 0 ? "md:col-span-2" : ""
                }`}
              >

                <article>

                  {/* IMAGE */}
                  <div
                    className={`relative overflow-hidden bg-[#EAF1F8] ${
                      index === 0
                        ? "aspect-[16/8]"
                        : "aspect-[16/10]"
                    }`}
                  >

                    {resource.image ? (
                      <img
                        src={resource.image}
                        alt={resource.title}
                        loading={index === 0 ? "eager" : "lazy"}
                        className="h-full w-full object-fill transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#E7F3FB] to-[#D5E8F7] px-6 text-center text-xl font-bold text-[#285174]">
                        {resource.title}
                      </div>
                    )}

                    <div className="absolute inset-0 bg-[#102B50]/0 transition-colors duration-300 group-hover:bg-[#102B50]/10" />

                    <div className="absolute left-5 top-5">
                      <span className="bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[2px] text-[#087BC1]">
                        Resource
                      </span>
                    </div>

                    <div className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl text-[#087BC1] opacity-0 shadow-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                      ↗
                    </div>

                  </div>

                  {/* TEXT */}
                  <div className="pt-5">

                    <div className="mb-3 flex items-center gap-3">
                      <span className="text-xs font-bold text-[#087BC1]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="h-px w-8 bg-[#D8E5F0]" />

                      <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#8795A6]">
                        TheTechGossip
                      </span>
                    </div>

                    <h3
                      className={`font-bold leading-snug text-[#102B50] transition-colors group-hover:text-[#087BC1] ${
                        index === 0
                          ? "max-w-2xl text-2xl md:text-3xl"
                          : "text-xl"
                      }`}
                    >
                      {resource.title}
                    </h3>

                    <div className="mt-4 flex items-center justify-between border-t border-[#E7EDF3] pt-4">

                      <span className="text-sm text-[#64748B]">
                        Explore this resource
                      </span>

                      <span className="text-lg text-[#087BC1] transition-transform group-hover:translate-x-2">
                        →
                      </span>

                    </div>

                  </div>

                </article>

              </Link>

            ))}

          </div>

        ) : (

          <div className="py-24 text-center">

            <h3 className="text-2xl font-bold text-[#102B50]">
              Resources Coming Soon
            </h3>

            <p className="mt-3 text-sm text-[#64748B]">
              New resources will be available here soon.
            </p>

          </div>

        )}

      </section>

      {/* BOTTOM CTA */}
      {/* <section className="bg-[#102B50]">
        <div className="mx-auto max-w-[1280px] px-5 py-12 md:px-10 md:py-16">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

            <div>
              <p className="text-xs font-bold uppercase tracking-[3px] text-[#73BDEB]">
                Stay Informed
              </p>

              <h2 className="mt-3 text-2xl font-bold text-white md:text-3xl">
                Explore ideas. Discover insights.
              </h2>
            </div>

            <Link
              href="/news"
              className="inline-flex w-fit items-center gap-3 border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#102B50]"
            >
              Read Latest News
              <span>→</span>
            </Link>

          </div>

        </div>
      </section> */}

    </main>
  );
}
