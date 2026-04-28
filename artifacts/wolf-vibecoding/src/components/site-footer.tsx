export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-foreground/10 mt-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <p className="font-serif text-2xl italic">Virginia Woolf</p>
          <p className="mt-1 text-xs tracking-[0.25em] uppercase text-muted-foreground">
            1882 — 1941
          </p>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
            {/* 占位简介，后续填充 */}
            一段关于本站宗旨的简短描述将在此处呈现。
          </p>
        </div>

        <div>
          <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground mb-4">
            导览
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#life" className="hover:opacity-60 transition-opacity">
                生平
              </a>
            </li>
            <li>
              <a href="#works" className="hover:opacity-60 transition-opacity">
                作品
              </a>
            </li>
            <li>
              <a href="#quotes" className="hover:opacity-60 transition-opacity">
                名言
              </a>
            </li>
            <li>
              <a href="#legacy" className="hover:opacity-60 transition-opacity">
                影响
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground mb-4">
            资源
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>参考文献 · 占位</li>
            <li>延伸阅读 · 占位</li>
            <li>致谢 · 占位</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-foreground/10">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-6 text-xs text-muted-foreground">
          © {year} Virginia Woolf · 致敬与纪念
        </div>
      </div>
    </footer>
  );
}
