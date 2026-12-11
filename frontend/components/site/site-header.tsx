"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PAGE_GUTTER } from "@/components/site/page-container";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { useAdminStore } from "@/lib/stores/admin-store";

// 바로가기 아이콘. 새 아이콘은 이 목록 끝에 추가한다.
const SHORTCUTS = [
  { href: "/titanic", label: "타이타닉", image: "/titanic.png", width: 256, height: 197 },
  { href: "/saju", label: "사주", image: "/saju.svg", width: 144, height: 144 },
];

const loginButtonClass =
  "h-[54px] min-w-[130px] rounded-lg px-6 text-[17px] font-[650] hover:bg-[#333] dark:hover:bg-white max-[480px]:h-[42px] max-[480px]:min-w-[100px]";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const unlocked = useAdminStore((state) => state.unlocked);
  const lock = useAdminStore((state) => state.lock);
  const loggedIn = pathname === "/admin" && unlocked;

  return (
    <header
      className={cn(
        "sticky top-0 z-[5] grid min-h-[108px] grid-cols-[minmax(max-content,1fr)_minmax(0,960px)_minmax(max-content,1fr)] items-start gap-x-10 gap-y-4 bg-background pt-4 pb-6 text-[#242424] dark:text-foreground",
        PAGE_GUTTER,
        "max-[480px]:min-h-[100px] max-[480px]:grid-cols-[auto_minmax(0,1fr)] max-[480px]:gap-3 max-[480px]:px-4 max-[480px]:pt-2 max-[480px]:pb-4",
      )}
    >
      <div className="-ml-3 flex flex-none flex-col items-center gap-1.5 justify-self-start max-[480px]:-ml-1.5">
        <Link
          aria-label="메인 페이지로 이동"
          className="group block rounded-lg focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0b5cab]"
          href="/"
          title="홈"
        >
          <Image
            alt=""
            className="block h-auto w-[66px] flex-none transition-[transform,filter] duration-150 group-hover:scale-105 group-hover:drop-shadow-[0_2px_4px_rgb(0_0_0/20%)] group-hover:brightness-[1.08] max-[480px]:w-[46px]"
            height={352}
            priority
            src="/logo/logo-mark.png"
            width={387}
          />
        </Link>
        <span className="font-brand text-[20px] leading-none font-bold tracking-[-0.01em] text-[#1b1b3a] dark:text-foreground max-[480px]:text-[15px]">
          Hey, MUMU
        </span>
      </div>

      {/* 가운데 열: 위에는 바로가기 아이콘, 아래에는 검색창.
          아이콘 줄(높이 60px)의 가운데를 왼쪽 로고 덩어리(그림 약 60px + 간격 6px + 글자 20px = 86px)의 가운데(43px)에 맞추려고 13px 내린다. */}
      <div className="mt-[13px] flex min-w-0 flex-col gap-[18px] max-[480px]:col-span-full max-[480px]:row-start-2 max-[480px]:mt-0">
        {/* 첫 아이콘의 가운데를 검색창의 돋보기와 "Search" 글자 사이(48px)에 맞춘다. */}
        <nav
          aria-label="바로가기"
          className="flex min-h-[60px] min-w-0 flex-wrap items-center gap-9 pl-[22px] max-[480px]:min-h-0 max-[480px]:gap-3.5 max-[480px]:pl-[21px]"
        >
          {SHORTCUTS.map((shortcut) => {
            const active = pathname === shortcut.href;
            return (
              <Link
                aria-current={active ? "page" : undefined}
                aria-label={shortcut.label}
                className={cn(
                  "grid size-[52px] flex-none place-items-center overflow-hidden rounded-full border-2 border-line bg-white hover:bg-[#ececec] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0b5cab] dark:bg-[#1e2030] dark:hover:bg-[#353850] max-[480px]:size-10",
                  active && "bg-[#ececec] dark:bg-[#353850]",
                )}
                href={shortcut.href}
                key={shortcut.href}
                title={shortcut.label}
              >
                <Image
                  alt=""
                  className="size-[84%] object-contain mix-blend-multiply dark:mix-blend-screen dark:invert"
                  height={shortcut.height}
                  src={shortcut.image}
                  width={shortcut.width}
                />
              </Link>
            );
          })}
        </nav>

        {/* 검색창은 메인 화면(/)에서만 보인다. */}
        {pathname === "/" && (
          <label className="relative block w-full text-[#15161f]">
            <span className="sr-only">검색</span>
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-[22px] size-5 -translate-y-1/2 fill-none stroke-current stroke-[2.2] [stroke-linecap:round] max-[480px]:left-[18px] max-[480px]:size-[18px]"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
            <Input
              className="h-14 rounded-full border-[#333] bg-white pr-6 pl-[54px] text-[16px] text-[#15161f] placeholder:text-[#757575] md:text-[16px] dark:border-[#e6e7ee] dark:bg-[#e6e7ee] dark:placeholder:text-[#5d6175] max-[480px]:h-11 max-[480px]:pl-[46px]"
              placeholder="Search..."
              type="search"
            />
          </label>
        )}
      </div>

      <div className="flex min-h-[60px] items-center justify-end gap-[22px] justify-self-end max-[480px]:min-h-0 max-[480px]:gap-3">
        {loggedIn ? (
          <Button
            className={loginButtonClass}
            onClick={() => {
              lock();
              router.push("/");
            }}
          >
            Log-out
          </Button>
        ) : (
          <Button className={loginButtonClass} nativeButton={false} render={<Link href="/login" />}>
            Log-in
          </Button>
        )}
        <ThemeToggle />
      </div>
    </header>
  );
}
