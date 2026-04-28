import { ArrowRight } from "lucide-react";
import { Section } from "@/components/section";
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
          {/* 左侧渐变遮罩，保证文字可读性 */}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30 md:via-background/60 md:to-transparent" />
          {/* 整体再叠一层底色，弱化照片对比度 */}
          <div className="absolute inset-0 bg-background/30" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 w-full">
          <div className="max-w-5xl">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
              {/* 占位标识，后续填充 */}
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
                href="#life"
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

      {/* 生平 */}
      <Section
        id="life"
        eyebrow="Life"
        title="生平"
        description="此处为生平板块的占位描述。后续将填入她的童年、布鲁姆斯伯里时期、婚姻与晚年等关键阶段。"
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
        description="此区域将依次呈现她的代表小说、散文与评论作品，后续填充封面、年份与简介。"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[
            "Mrs Dalloway",
            "To the Lighthouse",
            "Orlando",
            "The Waves",
            "A Room of One's Own",
            "Three Guineas",
          ].map((title, i) => (
            <article
              key={title}
              className="group bg-card border border-foreground/10 aspect-[3/4] flex flex-col justify-between p-6 hover:border-foreground/30 transition-colors"
            >
              <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground">
                Work · 0{i + 1}
              </p>
              <div>
                <p className="text-xs text-muted-foreground mb-2">YEAR</p>
                <h3 className="font-serif text-2xl md:text-3xl italic leading-tight">
                  {title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  简介占位，后续填充。
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* 名言 */}
      <Section
        id="quotes"
        eyebrow="Quotes"
        title="她说"
        description="此处展示她在小说与随笔中留下的金句，后续将逐条填入。"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-foreground/10 border border-foreground/10">
          {[1, 2, 3, 4].map((i) => (
            <blockquote
              key={i}
              className="bg-background p-8 md:p-10 flex flex-col justify-between gap-6"
            >
              <p className="font-serif text-xl md:text-2xl italic leading-snug">
                "一句尚未填入的引言占位将在此处呈现。"
              </p>
              <footer className="text-xs tracking-[0.25em] uppercase text-muted-foreground">
                — 出处占位 · 0{i}
              </footer>
            </blockquote>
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
          {[
            "现代主义文学",
            "女性主义思想",
            "意识流叙事",
          ].map((title, i) => (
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
