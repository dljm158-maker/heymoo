"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ContactDialog } from "@/components/site/contact-dialog";

type ToolLink = { name: string; href: string; icon: string };
type ToolMenu = { title: string; icon: ReactNode; links: ToolLink[] };

const AI_TOOLS: ToolLink[] = [
  { name: "ChatGPT", href: "https://chatgpt.com/", icon: "/ai/chatgpt.png" },
  { name: "Claude", href: "https://claude.ai/", icon: "/ai/claude.svg" },
  { name: "Gemini", href: "https://gemini.google.com/", icon: "/ai/gemini.png" },
  { name: "Grok", href: "https://grok.com/", icon: "/ai/grok.png" },
  { name: "Hugging Face", href: "https://huggingface.co/", icon: "/ai/huggingface.svg" },
  { name: "Higgsfield", href: "https://higgsfield.ai/", icon: "/ai/higgsfield.png" },
  { name: "Ollama", href: "https://ollama.com/", icon: "/ai/ollama.png" },
];

const DEV_TOOLS: ToolLink[] = [
  { name: "GitHub", href: "https://github.com/", icon: "/dev/github.svg" },
  { name: "Cloudflare", href: "https://www.cloudflare.com/", icon: "/dev/cloudflare.svg" },
  { name: "Vercel", href: "https://vercel.com/", icon: "/dev/vercel.svg" },
  { name: "Next.js", href: "https://nextjs.org/", icon: "/dev/nextjs.svg" },
  { name: "Neon", href: "https://neon.com/", icon: "/dev/neon.png" },
  { name: "Docker", href: "https://www.docker.com/", icon: "/dev/docker.svg" },
  { name: "Kubernetes", href: "https://kubernetes.io/", icon: "/dev/kubernetes.svg" },
  { name: "AWS", href: "https://aws.amazon.com/", icon: "/dev/aws.png" },
];

const LEARN_TOOLS: ToolLink[] = [
  { name: "VS Code", href: "https://code.visualstudio.com/", icon: "/learn/vscode.png" },
  { name: "Evernote", href: "https://evernote.com/", icon: "/learn/evernote.svg" },
  { name: "Notion", href: "https://www.notion.com/", icon: "/learn/notion.svg" },
  { name: "CLASS101", href: "https://class101.net/", icon: "/learn/class101.png" },
];

const TOOL_MENUS: ToolMenu[] = [
  {
    title: "AI 도구",
    icon: (
      <>
        <rect x="4" y="8" width="16" height="12" rx="2" />
        <path d="M12 8V4M2 14h2M20 14h2M9 13v2M15 13v2" />
      </>
    ),
    links: AI_TOOLS,
  },
  {
    title: "개발 도구",
    icon: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
    links: DEV_TOOLS,
  },
  {
    title: "학습",
    icon: (
      <>
        <path d="M12 7v14" />
        <path d="M3 18V5h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v13h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
      </>
    ),
    links: LEARN_TOOLS,
  },
];

const SOCIAL_LINKS: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/@meetmooai",
    icon: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <path d="m10 9 5 3-5 3z" />
      </>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/meetmooai/?hl=ko",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
  },
  {
    label: "Threads",
    href: "https://www.threads.com/@meetmooai",
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
      </>
    ),
  },
  {
    label: "X",
    href: "https://x.com/dlwjdan158",
    icon: <path d="M4 4l16 16M20 4 4 20" />,
  },
];

// 사이드 메뉴 버튼 공통 모양: 44px 정사각형, 22px 선 아이콘
const remoteButtonClass =
  "size-11 rounded-xl p-0 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground dark:hover:bg-sidebar-accent [&_svg]:size-[22px]! [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-2 [&_svg]:[stroke-linecap:round] [&_svg]:[stroke-linejoin:round]";
const remoteActiveClass =
  "bg-brand-soft text-brand hover:bg-brand-soft hover:text-brand dark:hover:bg-brand-soft";

function RemoteIcon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  );
}

export function RemoteSidebar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const homeActive = pathname === "/";

  return (
    <nav
      aria-label="빠른 메뉴"
      className="fixed top-4 bottom-4 left-3 z-10 flex w-[60px] flex-col items-center gap-1.5 overflow-y-auto rounded-[18px] border border-sidebar-border bg-sidebar py-2.5 shadow-[0_4px_16px_rgb(0_0_0/10%)]"
    >
      <Button
        aria-current={homeActive ? "page" : undefined}
        aria-label="홈"
        className={cn(remoteButtonClass, homeActive && remoteActiveClass)}
        nativeButton={false}
        render={<Link href="/" />}
        title="홈"
        variant="ghost"
      >
        <RemoteIcon>
          <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
        </RemoteIcon>
      </Button>
      <Button aria-label="강의" className={remoteButtonClass} title="강의" variant="ghost">
        <RemoteIcon>
          <path d="M22 10 12 5 2 10l10 5z" />
          <path d="M6 12v5c3 2 9 2 12 0v-5" />
          <path d="M22 10v6" />
        </RemoteIcon>
      </Button>

      <hr className="my-1 w-7 flex-none border-t border-sidebar-border" />

      {TOOL_MENUS.map((menu) => {
        const open = openMenu === menu.title;
        return (
          <Popover
            key={menu.title}
            onOpenChange={(next) => setOpenMenu(next ? menu.title : null)}
            open={open}
          >
            <PopoverTrigger
              render={
                <Button
                  aria-label={menu.title}
                  className={cn(remoteButtonClass, open && remoteActiveClass)}
                  title={menu.title}
                  variant="ghost"
                />
              }
            >
              <RemoteIcon>{menu.icon}</RemoteIcon>
            </PopoverTrigger>
            <PopoverContent
              align="start"
              className="max-h-[calc(100vh-16px)] w-[210px] gap-0 overflow-y-auto rounded-2xl border border-sidebar-border p-2.5 text-[#1f2a27] shadow-[0_4px_16px_rgb(0_0_0/12%)] ring-0 dark:text-foreground"
              side="right"
              sideOffset={16}
            >
              <PopoverTitle className="mx-2.5 mt-1.5 mb-2 text-[12px] font-bold text-[#5b6763] dark:text-muted-foreground">
                {menu.title}
              </PopoverTitle>
              {menu.links.map((tool) => (
                <a
                  className="flex items-center gap-3 rounded-[10px] px-2.5 py-2 text-[14px] hover:bg-muted"
                  href={tool.href}
                  key={tool.name}
                  onClick={() => setOpenMenu(null)}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Image
                    alt=""
                    className="size-6 flex-none rounded-[5px] object-contain dark:bg-white dark:p-0.5"
                    height={24}
                    src={tool.icon}
                    width={24}
                  />
                  {tool.name}
                </a>
              ))}
            </PopoverContent>
          </Popover>
        );
      })}

      <div className="min-h-3 flex-1" />

      {SOCIAL_LINKS.map((item) => (
        <Button
          aria-label={item.label}
          className={remoteButtonClass}
          key={item.label}
          nativeButton={false}
          render={<a href={item.href} rel="noopener noreferrer" target="_blank" />}
          title={item.label}
          variant="ghost"
        >
          <RemoteIcon>{item.icon}</RemoteIcon>
        </Button>
      ))}

      <ContactDialog
        trigger={
          <Button
            aria-label="메일 보내기"
            className={remoteButtonClass}
            title="메일 보내기"
            variant="ghost"
          />
        }
      >
        <RemoteIcon>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-10 6L2 7" />
        </RemoteIcon>
      </ContactDialog>
    </nav>
  );
}
