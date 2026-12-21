import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET - Fetch all published posts
export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      where: {
        published: true,
      },
      orderBy: {
        publishedAt: "desc",
      },
    });

    return NextResponse.json(posts);
  } catch (error) {
    console.error("GET /api/posts error:", error);

    return NextResponse.json(
      { error: "Failed to load posts" },
      { status: 500 }
    );
  }
}

// POST - Create a new post
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      heading,
      subHeading,
      content,
      image,
      category,
      author,
      featured,
      published,
      postType,
      publishedAt,
    } = body;

    // Validate required fields
    if (!heading || !content || !category) {
      return NextResponse.json(
        {
          error: "Heading, content and category are required",
        },
        { status: 400 }
      );
    }

    // Validate publication date
    let publicationDate = new Date();

    if (publishedAt) {
      if (
        typeof publishedAt !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(publishedAt)
      ) {
        return NextResponse.json(
          { error: "Invalid publication date" },
          { status: 400 }
        );
      }

      publicationDate = new Date(
        `${publishedAt}T00:00:00.000Z`
      );

      if (
        Number.isNaN(publicationDate.getTime()) ||
        publicationDate.toISOString().slice(0, 10) !== publishedAt
      ) {
        return NextResponse.json(
          { error: "Invalid publication date" },
          { status: 400 }
        );
      }
    }

    // Generate slug automatically
    const slug =
      heading
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") +
      "-" +
      Date.now();

    // Normalize post type
    const normalizedPostType =
      postType === "article" ? "article" : "news";

    // Create post
    const post = await prisma.post.create({
      data: {
        heading,
        subHeading: subHeading || null,
        slug,
        content,
        image: image || null,
        category,
        author: author || null,
        featured: featured ?? false,
        published: published ?? true,
        postType: normalizedPostType,
        publishedAt: publicationDate,
      },
    });

    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    console.error("POST /api/posts error:", error);

    return NextResponse.json(
      { error: "Failed to create post" },
      { status: 500 }
    );
  }
}