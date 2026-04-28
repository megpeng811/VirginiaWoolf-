import { ArrowRight } from "lucide-react";
import { Section } from "@/components/section";

export default function Home() {
  return (
    <>
      {/* Hero / 首页 */}
      <section
        id="home"
        className="scroll-mt-24 min-h-[100svh] flex items-center pt-24 md:pt-32"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10 w-full">
          <div className="max-w-4xl">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
              {/* 占位标语，后续填充 */}
              Wolf · Vibecoding
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold leading-[1.05] tracking-tight">
              {/* 占位主标题 */}
              一句话主张
              <br />
              将在此处呈现。
            </h1>
            <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              {/* 占位副标题 */}
              这里是品牌的简短介绍区域，后续会替换为正式文案。
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <a
                href="#works"
                className="group inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 text-sm tracking-wide hover:opacity-85 transition-opacity"
              >
                查看作品
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="text-sm tracking-wide border-b border-foreground pb-1 hover:opacity-70 transition-opacity"
              >
                联系我们
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 关于 */}
      <Section
        id="about"
        eyebrow="About"
        title="关于伍尔夫 Vibecoding"
        description="此处为关于板块的占位描述，后续将补充关于品牌、理念与团队的详细介绍。"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[1, 2, 3].map((i) => (
            <div key={i} className="border-t border-foreground/15 pt-6">
              <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground mb-3">
                0{i}
              </p>
              <h3 className="text-lg font-semibold mb-2">板块标题占位</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                此处为正文占位，后续将替换为实际内容。
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* 作品 */}
      <Section
        id="works"
        eyebrow="Works"
        title="精选作品"
        description="此区域用于展示精选案例与作品集，后续将填充具体内容。"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {[1, 2, 3, 4].map((i) => (
            <article
              key={i}
              className="group bg-card border border-foreground/10 aspect-[4/3] flex items-end p-6 hover:border-foreground/30 transition-colors"
            >
              <div>
                <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground mb-2">
                  Project 0{i}
                </p>
                <h3 className="text-xl font-semibold">作品标题占位</h3>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* 服务 */}
      <Section
        id="services"
        eyebrow="Services"
        title="我们提供"
        description="此区域用于呈现核心服务与能力清单，后续填充。"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/10 border border-foreground/10">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="bg-background p-8 hover:bg-card transition-colors"
            >
              <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground mb-3">
                0{i}
              </p>
              <h3 className="text-lg font-semibold mb-2">服务名称占位</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                简短的服务描述将在此处呈现。
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* 联系 */}
      <Section
        id="contact"
        eyebrow="Contact"
        title="开始一次对话"
        description="如果你对我们的工作感兴趣，欢迎联系。具体联系方式将在后续填充。"
      >
        <div className="flex flex-wrap gap-4">
          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 text-sm tracking-wide hover:opacity-85 transition-opacity"
          >
            发送邮件
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </Section>
    </>
  );
}
