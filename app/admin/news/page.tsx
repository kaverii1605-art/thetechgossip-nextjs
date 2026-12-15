
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getImageUrl } from "@/lib/imageUrl";

export const dynamic = "force-dynamic";

async function deleteNews(formData: FormData) {
  "use server";

  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid news ID");
  }

  await prisma.post.delete({
    where: { id },
  });

  revalidatePath("/admin/news");
  revalidatePath("/news");

  redirect("/admin/news");
}

export default async function AdminNewsPage() {
  const posts = await prisma.post.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="min-h-screen bg-[#F3F8F8] px-4 py-6 md:px-8 md:py-10">
      <div className="mx-auto max-w-7xl">

        {/* PAGE HEADER */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#078B8D]">
              TheTechGossip Admin
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-[#061C4A] md:text-4xl">
              Manage News
            </h1>

            <p className="mt-2 text-sm text-[#64748B]">
              View, edit and manage all your news articles.
            </p>
          </div>

          <Link
            href="/admin/add-news"
            className="inline-flex items-center gap-2 rounded-lg bg-[#078B8D] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#067476]"
          >
            <span className="text-lg">+</span>
            Add News
          </Link>
        </div>

        {/* NEWS COUNT */}
        <div className="mb-7 rounded-xl border border-[#DCEAE8] bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#64748B]">
                Total News Articles
              </p>

              <p className="mt-2 text-3xl font-bold text-[#061C4A]">
                {posts.length}
              </p>

              <p className="mt-1 text-xs text-[#94A3B8]">
                All articles in your database
              </p>
            </div>

            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#E5F7F5] text-2xl text-[#078B8D]">
              <span aria-hidden="true">▤</span>
            </div>
          </div>
        </div>

        {/* NEWS TABLE */}
        <div className="overflow-hidden rounded-xl border border-[#DCEAE8] bg-white shadow-sm">

          {/* TABLE HEADER */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCEAE8] px-5 py-4">
            <div>
              <h2 className="font-semibold text-[#061C4A]">
                All News Articles
              </h2>

              <p className="mt-1 text-xs text-[#64748B]">
                Manage your published articles and drafts.
              </p>
            </div>

            <span className="rounded-full bg-[#E5F7F5] px-3 py-1 text-xs font-semibold text-[#078B8D]">
              {posts.length} Articles
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">

              <thead className="bg-[#F4FAF9] text-[#354052]">
                <tr>
                  <th className="px-5 py-4 font-semibold">News</th>
                  <th className="px-5 py-4 font-semibold">Category</th>
                  <th className="px-5 py-4 font-semibold">Author</th>
                  <th className="px-5 py-4 font-semibold">Date</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-center font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#EDF3F2]">
                {posts.map((post) => (
                  <tr
                    key={post.id}
                    className="transition hover:bg-[#F7FBFA]"
                  >
                    {/* TITLE AND IMAGE */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {post.image ? (
                          <img
                            src={getImageUrl(post.image)}
                            alt=""
                            className="h-14 w-20 shrink-0 rounded-lg border border-[#DCEAE8] object-cover"
                          />
                        ) : (
                          <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-lg bg-[#F1F6F5] text-xs text-[#94A3B8]">
                            No image
                          </div>
                        )}

                        <div className="max-w-xs">
                          <p className="font-semibold leading-5 text-[#061C4A]">
                            {post.heading}
                          </p>

                          <p className="mt-1 truncate text-xs text-[#94A3B8]">
                            {post.slug}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* CATEGORY */}
                    <td className="px-5 py-4">
                      <span className="inline-block rounded-md bg-[#F0F7F7] px-2.5 py-1 text-xs font-medium text-[#078B8D]">
                        {post.category || "—"}
                      </span>
                    </td>

                    {/* AUTHOR */}
                    <td className="px-5 py-4 text-[#64748B]">
                      {post.author || "—"}
                    </td>

                    {/* DATE */}
                    <td className="whitespace-nowrap px-5 py-4 text-[#64748B]">
                      {new Date(post.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                    {/* PUBLISHED STATUS */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                          post.published
                            ? "bg-[#E8F7EE] text-[#16834A]"
                            : "bg-[#FFF5DF] text-[#A66A08]"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            post.published
                              ? "bg-[#16834A]"
                              : "bg-[#D99A22]"
                          }`}
                        />
                        {post.published ? "Published" : "Draft"}
                      </span>
                    </td>

                    {/* ACTIONS */}
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">

                        <Link
                          href={`/admin/news/${post.id}/edit`}
                          className="rounded-lg border border-[#CDE9E5] bg-[#EAF7F5] px-3.5 py-2 text-xs font-semibold text-[#078B8D] transition hover:bg-[#D9F0EC]"
                        >
                          Edit
                        </Link>

                        <form action={deleteNews}>
                          <input
                            type="hidden"
                            name="id"
                            value={post.id}
                          />

                          <button
                            type="submit"
                            className="rounded-lg border border-[#F5DADA] bg-[#FFF1F1] px-3.5 py-2 text-xs font-semibold text-[#C24141] transition hover:bg-[#FDE2E2]"
                          >
                            Delete
                          </button>
                        </form>

                      </div>
                    </td>
                  </tr>
                ))}

                {/* EMPTY STATE */}
                {posts.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-16 text-center"
                    >
                      <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#E5F7F5] text-2xl text-[#078B8D]">
                        ▤
                      </div>

                      <p className="font-semibold text-[#061C4A]">
                        No news articles found
                      </p>

                      <p className="mt-1 text-sm text-[#64748B]">
                        Add your first news article to get started.
                      </p>

                      <Link
                        href="/admin/add-news"
                        className="mt-4 inline-flex rounded-lg bg-[#078B8D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#067476]"
                      >
                        + Add News
                      </Link>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* TABLE FOOTER */}
          {posts.length > 0 && (
            <div className="border-t border-[#DCEAE8] bg-[#FAFCFC] px-5 py-3">
              <p className="text-xs text-[#64748B]">
                Showing {posts.length} news articles
              </p>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}
