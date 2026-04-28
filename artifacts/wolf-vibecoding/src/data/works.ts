export interface Work {
  slug: string;
  title: string;
  year: string;
  type: string;
  summary: string;
  description: string;
}

export const WORKS: Work[] = [
  {
    slug: "mrs-dalloway",
    title: "Mrs Dalloway",
    year: "—",
    type: "—",
    summary: "简介占位，后续填充。",
    description: "正文占位，后续将填入完整介绍。",
  },
  {
    slug: "to-the-lighthouse",
    title: "To the Lighthouse",
    year: "—",
    type: "—",
    summary: "简介占位，后续填充。",
    description: "正文占位，后续将填入完整介绍。",
  },
  {
    slug: "orlando",
    title: "Orlando",
    year: "—",
    type: "—",
    summary: "简介占位，后续填充。",
    description: "正文占位，后续将填入完整介绍。",
  },
  {
    slug: "the-waves",
    title: "The Waves",
    year: "—",
    type: "—",
    summary: "简介占位，后续填充。",
    description: "正文占位，后续将填入完整介绍。",
  },
  {
    slug: "a-room-of-ones-own",
    title: "A Room of One's Own",
    year: "—",
    type: "—",
    summary: "简介占位，后续填充。",
    description: "正文占位，后续将填入完整介绍。",
  },
  {
    slug: "three-guineas",
    title: "Three Guineas",
    year: "—",
    type: "—",
    summary: "简介占位，后续填充。",
    description: "正文占位，后续将填入完整介绍。",
  },
];

export function getWorkBySlug(slug: string): Work | undefined {
  return WORKS.find((w) => w.slug === slug);
}
