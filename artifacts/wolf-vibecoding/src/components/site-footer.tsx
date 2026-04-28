export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-foreground/10 mt-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="text-base font-semibold tracking-wide">伍尔夫 Vibecoding</p>
          <p className="mt-2 text-xs text-muted-foreground">
            {/* 占位简介，后续填充 */}
            一句简短的品牌描述将在此处呈现。
          </p>
        </div>

        <div className="flex flex-col md:items-end gap-2 text-xs text-muted-foreground">
          <div className="flex gap-4">
            <a href="#about" className="hover:opacity-60 transition-opacity">
              关于
            </a>
            <a href="#works" className="hover:opacity-60 transition-opacity">
              作品
            </a>
            <a href="#contact" className="hover:opacity-60 transition-opacity">
              联系
            </a>
          </div>
          <p>© {year} 伍尔夫 Vibecoding. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
