export interface Work {
  slug: string;
  title: string;
  titleZh: string;
  year: string;
  type: string;
  summary: string;
  description: string;
}

export const WORKS: Work[] = [
  {
    slug: "mrs-dalloway",
    title: "Mrs Dalloway",
    titleZh: "达洛维夫人",
    year: "1925",
    type: "长篇小说",
    summary:
      "一战后伦敦的六月，克拉丽莎·达洛维筹备一场晚宴，时间在意识中折返、回响。",
    description:
      "小说以一日为时间跨度，将达洛维夫人筹备晚宴的日常与退伍军人塞普蒂默斯的崩溃并置，借由意识流与自由间接引语呈现记忆、爱与死亡。它是伍尔夫最具代表性的现代主义实验之一，也奠定了其后作品的叙事根基。",
  },
  {
    slug: "to-the-lighthouse",
    title: "To the Lighthouse",
    titleZh: "到灯塔去",
    year: "1927",
    type: "长篇小说",
    summary:
      "拉姆齐一家在赫布里底群岛的别墅，时间像潮水般漫过人物的感知与记忆。",
    description:
      "小说分为「窗」「时光流逝」「灯塔」三部分，以拉姆齐一家两次海岛之行的间隔，写下战争、亲人离世、艺术家莉莉对画作的执着。被普遍视为伍尔夫艺术的巅峰，也是英国现代主义小说的高点。",
  },
  {
    slug: "orlando",
    title: "Orlando",
    titleZh: "奥兰多",
    year: "1928",
    type: "长篇小说 / 传记体",
    summary:
      "一位贵族诗人横跨四百年，在不同时代与性别之间穿行的奇幻传记。",
    description:
      "副题「一部传记」(A Biography)，灵感来自伍尔夫与维塔·萨克维尔-韦斯特的关系。奥兰多从伊丽莎白时代活到二十世纪，途中由男性变为女性。小说以戏谑的笔触解构传记体与性别本质，是伍尔夫最为通俗也最具叛逆性的一部。",
  },
  {
    slug: "the-waves",
    title: "The Waves",
    titleZh: "海浪",
    year: "1931",
    type: "长篇小说 / 实验文体",
    summary:
      "六个人的内心独白，如同海浪自童年涌至晚年，反复推进又退却。",
    description:
      "全书没有传统意义上的情节，由伯纳德、苏珊、罗达、奈维尔、珍妮、路易斯六位人物轮流的独白组成，间以描绘海与日光的「插段」。伍尔夫称之为「散文剧」，是她形式上最为大胆的小说，也最贴近诗。",
  },
  {
    slug: "a-room-of-ones-own",
    title: "A Room of One's Own",
    titleZh: "一间自己的房间",
    year: "1929",
    type: "随笔 / 演讲集",
    summary:
      "「一个女人若要写作，必须有钱，还要有一间自己的房间。」",
    description:
      "改写自 1928 年她在剑桥纽纳姆与格顿学院的两次演讲。伍尔夫梳理英国文学史中女性写作者被遮蔽的处境，提出经济独立与私人空间是创作的前提。该书是二十世纪女性主义文学批评最具影响力的奠基之作。",
  },
  {
    slug: "three-guineas",
    title: "Three Guineas",
    titleZh: "三枚金币",
    year: "1938",
    type: "随笔 / 政论",
    summary:
      "在战争阴云下回应「如何阻止战争」，把父权、教育与战争连成同一道问题。",
    description:
      "以书信体回应一位律师的来信，伍尔夫以三枚假想的金币——分别捐给女子学院、女性职业团体与反战联盟——展开论证：战争不是孤立的政治事件，它与父权制下的教育、职业与家庭结构同根。是她最具锋芒的政论作品。",
  },
];

export function getWorkBySlug(slug: string): Work | undefined {
  return WORKS.find((w) => w.slug === slug);
}
