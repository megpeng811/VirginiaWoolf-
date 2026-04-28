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
              "一个女人若要写作，必须有钱，还要有一间自己的房间。"
              <span className="block mt-2 not-italic font-sans text-sm tracking-wide">
                — 《一间自己的房间》，1929
              </span>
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
        description="维吉尼亚·伍尔夫（Adeline Virginia Woolf，1882—1941），英国现代主义作家、文学评论家、出版人，也是二十世纪最具影响力的女性主义思想者之一。她与弟弟妹妹们以伦敦布鲁姆斯伯里街区为中心，聚集起一批改变了英国文学、艺术与思想格局的人，被称为「布鲁姆斯伯里集团」。"
      >
        <ol className="relative border-l border-foreground/20 pl-8 space-y-12">
          {[
            {
              year: "1882",
              title: "生于伦敦海德公园门",
              text:
                "1月25日生于伦敦肯辛顿，父亲莱斯利·斯蒂芬是著名的传记编纂家与登山家，母亲茱莉亚出身名门，家中常有维多利亚晚期的文人往来。",
            },
            {
              year: "1895—1897",
              title: "母亲与姐姐相继离世",
              text:
                "13岁丧母，15岁失去同母异父的姐姐斯黛拉。两次亲人离世引发她最早的精神崩溃，也为日后《到灯塔去》《海浪》等作品中关于失去与时间的主题埋下根。",
            },
            {
              year: "1904",
              title: "父亲去世，迁居布鲁姆斯伯里",
              text:
                "父亲莱斯利去世后，她与姐姐凡妮莎、兄弟搬至布鲁姆斯伯里 46 Gordon Square。围绕这套公寓逐渐形成「布鲁姆斯伯里集团」，成员包括凯恩斯、罗杰·弗莱、E. M. 福斯特、伦纳德·伍尔夫等。同年她开始为《泰晤士报文学副刊》撰稿。",
            },
            {
              year: "1912",
              title: "与伦纳德·伍尔夫结婚",
              text:
                "嫁给政治评论家、作家伦纳德·伍尔夫。两人共同度过此后近三十年，伦纳德也是她精神动荡时期最重要的支持者。",
            },
            {
              year: "1915",
              title: "出版处女作《远航》",
              text:
                "首部长篇小说 The Voyage Out 出版，文风仍偏向传统，但已显露其对内心世界的敏感。",
            },
            {
              year: "1917",
              title: "与伦纳德创办霍加斯出版社",
              text:
                "在自家客厅创办 Hogarth Press，出版了 T. S. 艾略特《荒原》、凯瑟琳·曼斯菲尔德、弗洛伊德著作英译等一批塑造现代主义的关键文本，也使她在写作上获得彻底自由。",
            },
            {
              year: "1922",
              title: "《雅各的房间》——风格转折",
              text:
                "Jacob's Room 标志她正式转向意识流与片段式结构，是其现代主义实验的起点。",
            },
            {
              year: "1925—1931",
              title: "创作高峰",
              text:
                "六年间相继出版《达洛维夫人》（1925）、《到灯塔去》（1927）、《奥兰多》（1928）、《一间自己的房间》（1929）、《海浪》（1931），构筑起其文学版图的核心。",
            },
            {
              year: "1938",
              title: "《三枚金币》出版",
              text:
                "在欧洲战云笼罩之际写下这部反战政论，把父权制、教育与战争连成同一道问题，成为她最具锋芒的随笔。",
            },
            {
              year: "1941",
              title: "于乌斯河自沉",
              text:
                "3月28日，长期受抑郁与精神崩溃折磨的她在苏塞克斯郡寓所附近的乌斯河中自沉，享年59岁。临行前留给伦纳德的遗书写道：「我所拥有过的一切幸福，都是你给的。」遗作《幕间》于同年出版。",
            },
          ].map((item) => (
            <li key={item.year} className="relative">
              <span className="absolute -left-[37px] top-3 h-2 w-2 rounded-full bg-foreground" />
              <p className="font-serif text-2xl md:text-3xl italic">
                {item.year}
              </p>
              <p className="mt-1 text-base md:text-lg font-medium">
                {item.title}
              </p>
              <p className="mt-2 text-sm md:text-base text-muted-foreground leading-relaxed max-w-xl">
                {item.text}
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
        description="伍尔夫的写作改变了二十世纪小说的形态——它不再追逐外部事件，而是潜入意识本身的褶皱。她也以《一间自己的房间》《三枚金币》两部随笔，为日后女性主义批评铺下了第一块石阶。"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              title: "现代主义文学",
              text:
                "与乔伊斯、普鲁斯特并列为意识流小说的奠基者，但她的笔触更加抒情与节制，将日常瞬间提升为可见的永恒。后世从凯瑟琳·曼斯菲尔德、伊丽莎白·鲍恩到玛格丽特·阿特伍德、麦克尤恩、扎迪·史密斯，皆可见其影子。",
            },
            {
              title: "女性主义思想",
              text:
                "「一个女人若要写作，必须有钱，还要有一间自己的房间。」——这句话奠定了二十世纪女性主义文学批评的起点。她对女性写作历史的重述、对「家中的天使」的拒绝，以及对父权制与战争的并置批判，至今仍被反复阅读与援引。",
            },
            {
              title: "意识流与时间感",
              text:
                "她以自由间接引语与感觉的游移重新分配叙事的重心：一日（《达洛维夫人》）、一段相隔十年的海岛之行（《到灯塔去》）、一组生命的潮汐（《海浪》）。「时间」在她笔下不再线性，而是随意识收缩与扩张。",
            },
          ].map((item, i) => (
            <div key={item.title} className="border-t border-foreground/15 pt-6">
              <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground mb-3">
                0{i + 1}
              </p>
              <h3 className="font-serif text-2xl italic mb-3">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* 引言长卷 */}
        <div className="mt-20 border-t border-foreground/15 pt-12">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-8">
            In Her Own Words
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {[
              {
                quote:
                  "「在大多数历史里，无名氏都是一个女人。」",
                source: "《一间自己的房间》",
              },
              {
                quote:
                  "「锁上你们的图书馆吧，但你无法在我的思想之自由上加任何门、锁或铁闩。」",
                source: "《一间自己的房间》",
              },
              {
                quote:
                  "「身为女人，我没有国家。身为女人，我不要国家。身为女人，我的国家是整个世界。」",
                source: "《三枚金币》",
              },
              {
                quote:
                  "「人不应当是一个，而应当是无数个。」",
                source: "《奥兰多》",
              },
            ].map((q) => (
              <blockquote
                key={q.quote}
                className="border-l-2 border-foreground pl-6"
              >
                <p className="font-serif text-lg md:text-xl italic leading-snug">
                  {q.quote}
                </p>
                <footer className="mt-3 text-xs tracking-[0.25em] uppercase text-muted-foreground">
                  — {q.source}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
