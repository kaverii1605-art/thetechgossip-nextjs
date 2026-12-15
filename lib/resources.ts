
import fs from "node:fs/promises";
import path from "node:path";

export type Resource = {
  title: string;
  href: string;
  image: string | null;
};

const publicDir = path.join(process.cwd(), "public");

async function findLandingPages(directory: string): Promise<Resource[]> {
  let entries;

  try {
    entries = await fs.readdir(directory, { withFileTypes: true });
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

    if (!entry.isFile() || entry.name.toLowerCase() !== "index.html") {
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

        const content = tag.match(/\bcontent\s*=\s*["']([^"']+)["']/i)?.[1];

        if (name?.toLowerCase() === key.toLowerCase() && content) {
          return content.trim();
        }
      }

      return "";
    };

    const getAttribute = (tag: string, attribute: string) => {
      const escaped = attribute.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return tag.match(new RegExp(`\\b${escaped}\\s*=\\s*["']([^"']+)["']`, "i"))?.[1]?.trim() || "";
    };

    const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);

    const title =
      getMeta("resource-title") ||
      getMeta("og:title") ||
      titleMatch?.[1]?.replace(/<[^>]*>/g, "").trim() ||
      path.basename(folder);

    const imageTags = html.match(/<img\b[^>]*>/gi) ?? [];

    const mainBanner = imageTags.find((tag) =>
      /banner|hero/i.test(
        `${getAttribute(tag, "class")} ${getAttribute(tag, "id")} ${getAttribute(tag, "src")} ${getAttribute(tag, "alt")}`
      )
    );

    const fallbackImage = imageTags.find((tag) => {
      const src = getAttribute(tag, "src");
      return src && !/logo|icon|favicon/i.test(
        `${src} ${getAttribute(tag, "alt")} ${getAttribute(tag, "class")}`
      );
    });

    const imageValue =
      (mainBanner ? getAttribute(mainBanner, "src") : "") ||
      getMeta("resource-image") ||
      getMeta("og:image") ||
      (fallbackImage ? getAttribute(fallbackImage, "src") : "") ||
      "";

    let image: string | null = null;

    if (imageValue) {
      if (/^https?:\/\//i.test(imageValue)) {
        image = imageValue;
      } else if (imageValue.startsWith("/") && !imageValue.startsWith("//")) {
        image = imageValue;
      } else if (!imageValue.startsWith("data:")) {
        const cleanPath = imageValue.split(/[?#]/)[0];
        const imagePath = path.resolve(folder, cleanPath);
        const relativeImagePath = path.relative(publicDir, imagePath);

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

export async function getResources(): Promise<Resource[]> {
  return (await findLandingPages(publicDir)).sort((a, b) =>
    a.title.localeCompare(b.title)
  );
}
