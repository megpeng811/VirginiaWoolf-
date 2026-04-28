import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background text-foreground">
      <div className="text-center px-6">
        <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground">
          404
        </p>
        <h1 className="mt-4 text-3xl md:text-4xl font-semibold">
          页面未找到
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          抱歉，你访问的页面不存在。
        </p>
        <Link
          href="/"
          className="mt-8 inline-block border-b border-foreground pb-1 text-sm hover:opacity-70 transition-opacity"
        >
          返回首页
        </Link>
      </div>
    </div>
  );
}
