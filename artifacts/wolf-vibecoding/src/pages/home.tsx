import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { Section } from "@/components/section";
import { WORKS } from "@/data/works";
import heroPortrait from "@assets/2_1777360226721.jpg";

export default function Home() {
  return (
    <>
      {/* Hero / 首页 */}
      <section
        id="home"
        className="relative scroll-mt-24 min-h-[100svh] flex items-center pt-24 md:pt-32 overflow-hidden"
      >
        {/* 底图：维吉尼亚·伍尔夫肖像 */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <img
            src={heroPortrait}
            alt="Virginia Woolf"
            className="absolute inset-y-0 right-0 h-full w-full md:w-[65%] object-cover object-center opacity-35 mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30 md:via-background/60 md:to-transparent" />
          <div className="absolute inset-0 bg-background/30" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 w-full">
          <div className="max-w-5xl">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
              English Modernist · 1882—1941
            </p>
            <h1 className="font-serif font-medium tracking-tight leading-[1.08]">
              <span className="block text-6xl md:text-8xl lg:text-[9rem]">
                Virginia
              </span>
              <span className="block italic text-6xl md:text-8xl lg:text-[9rem] mt-2">
                Woolf
              </span>
            </h1>
            <p className="mt-10 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed font-serif italic">
              {/* 占位副标题，后续替换为正式引语或介绍 */}
              "一句标志性引言或简短介绍将在此处呈现。"
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <a
                href="#about"
                className="group inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 text-sm tracking-wide hover:opacity-85 transition-opacity"
              >
                走进她的世界
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#works"
                className="text-sm tracking-wide border-b border-foreground pb-1 hover:opacity-70 transition-opacity"
              >
                浏览作品
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 关于她 */}
      <Section
        id="about"
        eyebrow="About Her"
        title="关于她"
        description="此处为关于她的总览板块，后续将填入她的成长背景、思想形成、布鲁姆斯伯里时期、婚姻、写作历程与晚年等内容。"
      >
        <ol className="relative border-l border-foreground/20 pl-8 space-y-12">
          {[
            { year: "1882", label: "出生节点占位" },
            { year: "1904", label: "重要事件占位" },
            { year: "1925", label: "代表作出版占位" },
            { year: "1941", label: "晚年与离世占位" },
          ].map((item) => (
            <li key={item.year} className="relative">
              <span className="absolute -left-[37px] top-2 h-2 w-2 rounded-full bg-foreground" />
              <p className="font-serif text-3xl md:text-4xl italic">
                {item.year}
              </p>
              <p className="mt-2 text-sm md:text-base text-muted-foreground leading-relaxed max-w-xl">
                {item.label}，正文内容将在后续填充。
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 作品 */}
      <Section
        id="works"
        eyebrow="Works"
        title="代表作品"
        description="点击任一作品卡片可进入详情页，详情内容将在后续逐部填充。"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {WORKS.map((work, i) => (
            <Link
              key={work.slug}
              href={`/works/${work.slug}`}
              className="group bg-card border border-foreground/10 aspect-[3/4] flex flex-col justify-between p-6 hover:border-foreground/40 hover:bg-card/60 transition-all"
            >
              <div className="flex items-start justify-between">
                <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground">
                  Work · 0{i + 1}
                </p>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  {work.year} · {work.type}
                </p>
                <h3 className="font-serif text-2xl md:text-3xl italic leading-tight">
                  {work.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {work.titleZh}
                </p>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {work.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* 影响 */}
      <Section
        id="legacy"
        eyebrow="Legacy"
        title="影响与遗产"
        description="此处用于呈现她对现代主义文学、女性主义与意识流叙事的深远影响，后续填充。"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {["现代主义文学", "女性主义思想", "意识流叙事"].map((title, i) => (
            <div key={title} className="border-t border-foreground/15 pt-6">
              <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground mb-3">
                0{i + 1}
              </p>
              <h3 className="font-serif text-2xl italic mb-3">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                正文占位，后续将替换为对该方向影响的具体描述。
              </p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
