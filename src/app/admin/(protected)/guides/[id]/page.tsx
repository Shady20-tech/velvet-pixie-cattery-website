import Link from "next/link";
import { notFound } from "next/navigation";

import { GuideForm, type GuideFormValues } from "@/components/admin/guide-form";
import { getGuideById } from "@/lib/admin/data";

export const dynamic = "force-dynamic";

export default async function AdminGuidePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const creating = id === "new";

  if (!creating && !/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const guide = creating ? null : await getGuideById(id);
  if (!creating && !guide) notFound();

  const values: GuideFormValues = guide
    ? {
        id: guide.id,
        title: guide.title,
        slug: guide.slug,
        breed: guide.breed ?? "",
        category: guide.category ?? "",
        excerpt: guide.excerpt ?? "",
        content: guide.content_mdx,
        coverUrl: guide.cover_image_url ?? "",
        readTime: guide.read_time ?? "",
        vetReviewed: guide.vet_reviewed,
        published: Boolean(guide.published_at),
        sortOrder: String(guide.sort_order ?? 100),
      }
    : {
        id: "",
        title: "",
        slug: "",
        breed: "",
        category: "",
        excerpt: "",
        content: "",
        coverUrl: "",
        readTime: "",
        vetReviewed: false,
        published: false,
        sortOrder: "100",
      };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link
            href="/admin/guides"
            className="text-[0.6875rem] uppercase tracking-[0.16em] text-espresso-muted hover:text-plum"
          >
            ← All guides
          </Link>
          <h1 className="mt-2 font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-espresso">
            {creating ? "Write a guide" : values.title}
          </h1>
        </div>
        {!creating && values.published ? (
          <Link
            href={`/care-guides/${values.slug}`}
            className="text-[0.6875rem] uppercase tracking-[0.14em] text-plum hover:text-plum-deep"
          >
            View the live guide →
          </Link>
        ) : null}
      </header>

      <GuideForm values={values} />
    </div>
  );
}
