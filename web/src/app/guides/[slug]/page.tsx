import Link from "next/link";
import { notFound } from "next/navigation";
import { demoMode } from "@/lib/config";
import { guides } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  return guide ? pageMeta(`/guides/${slug}`, guide.title, guide.summary, false) : {};
}

export default async function Guide({ params }: Props) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!demoMode || !guide) notFound();
  return (
    <main id="main" className="section">
      <article className="shell narrow">
        <p className="eyebrow">Sample article, awaiting review</p>
        <h1>{guide.title}</h1>
        <p className="lede">{guide.summary}</p>
        {guide.sections.map(([heading, text]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
        <Link className="text-link" href="/guides">
          All guides
        </Link>
      </article>
    </main>
  );
}
