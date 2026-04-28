import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "首页", href: "#home" },
  { label: "生平", href: "#life" },
  { label: "作品", href: "#works" },
  { label: "名言", href: "#quotes" },
  { label: "影响", href: "#legacy" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-foreground/10"
          : "bg-transparent border-b border-transparent",
      ].join(" ")}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex h-16 md:h-20 items-center justify-between">
          <a
            href="#home"
            className="flex items-baseline gap-2 hover:opacity-70 transition-opacity"
          >
            <span className="font-serif text-xl md:text-2xl italic tracking-tight">
              Virginia Woolf
            </span>
            <span className="text-xs tracking-[0.25em] uppercase text-muted-foreground hidden sm:inline">
              1882—1941
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-10">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm tracking-wide hover:opacity-60 transition-opacity"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 -mr-2 hover:opacity-70 transition-opacity"
            aria-label={open ? "关闭菜单" : "打开菜单"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <nav className="md:hidden pb-6 pt-2 flex flex-col gap-4 border-t border-foreground/10">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm tracking-wide py-1 hover:opacity-60 transition-opacity"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
