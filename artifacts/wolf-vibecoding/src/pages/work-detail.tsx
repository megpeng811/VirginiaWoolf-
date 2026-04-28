import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect } from "react";
import { WORKS, getWorkBySlug } from "@/data/works";
import NotFound from "@/pages/not-found";

export default function WorkDetail() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug ?? "";
  const work = getWorkBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!work) {
    return <NotFound />;
  }

  const idx = WORKS.findIndex((w) => w.slug === work.slug);
  const prev = idx > 0 ? WORKS[idx - 1] : null;
  const next = idx < WORKS.length - 1 ? WORKS[idx + 1] : null;

  return (
    <article className="pt-32 md:pt-40 pb-24">
      <div className="mx-auto max-w-4xl px-6 md:px-10">
        <Link
          href="/#works"
          className="inline-flex items-center gap-2 text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors mb-12"
        >
          <ArrowLeft className="h-4 w-4" />
          返回作品列表
        </Link>

        <header className="border-b border-foreground/15 pb-10">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
            Work · {String(idx + 1).padStart(2, "0")}
          </p>
          <h1 className="font-serif text-5xl md:text-7xl italic leading-[1.05] tracking-tight">
            {work.title}
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">{work.titleZh}</p>
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-sm">
            <div>
              <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground mb-1">
                年份
              </p>
              <p>{work.year}</p>
            </div>
            <div>
              <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground mb-1">
                类型
              </p>
              <p>{work.type}</p>
            </div>
          </div>
        </header>

        <section className="py-14 space-y-10">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              简介
            </p>
            <p className="text-lg md:text-xl leading-relaxed">{work.summary}</p>
          </div>

          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              详细介绍
            </p>
            <div className="text-base leading-relaxed text-muted-foreground space-y-4">
              <p>{work.description}</p>
            </div>
          </div>
        </section>

        {/* 上一篇 / 下一篇 */}
        <nav className="border-t border-foreground/15 pt-8 flex items-center justify-between gap-4">
          {prev ? (
            <Link
              href={`/works/${prev.slug}`}
              className="group flex flex-col text-left max-w-[45%]"
            >
              <span className="inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase text-muted-foreground mb-2">
                <ArrowLeft className="h-3 w-3" />
                上一部
              </span>
              <span className="font-serif text-lg italic group-hover:opacity-70 transition-opacity truncate">
                {prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link
              href={`/works/${next.slug}`}
              className="group flex flex-col text-right max-w-[45%] ml-auto"
            >
              <span className="inline-flex items-center justify-end gap-2 text-xs tracking-[0.25em] uppercase text-muted-foreground mb-2">
                下一部
                <ArrowRight className="h-3 w-3" />
              </span>
              <span className="font-serif text-lg italic group-hover:opacity-70 transition-opacity truncate">
                {next.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </article>
  );
}
