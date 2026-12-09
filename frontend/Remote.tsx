import { useEffect, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import ContactModal from "./ContactModal";

type RemoteItem = { label: string; icon: ReactNode; href?: string };

const MENU_ITEMS: RemoteItem[] = [
  {
    label: "강의",
    icon: (
      <>
        <path d="M22 10 12 5 2 10l10 5z" />
        <path d="M6 12v5c3 2 9 2 12 0v-5" />
        <path d="M22 10v6" />
      </>
    ),
  },
];

const AI_ITEM: RemoteItem = {
  label: "AI 도구",
  icon: (
    <>
      <rect x="4" y="8" width="16" height="12" rx="2" />
      <path d="M12 8V4M2 14h2M20 14h2M9 13v2M15 13v2" />
    </>
  ),
};

type MenuKey = "ai" | "dev" | "learn";
type MenuLink = { name: string; href: string; icon: string };

const AI_TOOLS: MenuLink[] = [
  { name: "ChatGPT", href: "https://chatgpt.com/", icon: "/ai/chatgpt.png" },
  { name: "Claude", href: "https://claude.ai/", icon: "/ai/claude.svg" },
  { name: "Gemini", href: "https://gemini.google.com/", icon: "/ai/gemini.png" },
  { name: "Grok", href: "https://grok.com/", icon: "/ai/grok.png" },
  {
    name: "Hugging Face",
    href: "https://huggingface.co/",
    icon: "/ai/huggingface.svg",
  },
  {
    name: "Higgsfield",
    href: "https://higgsfield.ai/",
    icon: "/ai/higgsfield.png",
  },
  { name: "Ollama", href: "https://ollama.com/", icon: "/ai/ollama.png" },
];
const DEV_ITEM: RemoteItem = {
  label: "개발 도구",
  icon: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
};

const DEV_TOOLS: MenuLink[] = [
  { name: "GitHub", href: "https://github.com/", icon: "/dev/github.svg" },
  {
    name: "Cloudflare",
    href: "https://www.cloudflare.com/",
    icon: "/dev/cloudflare.svg",
  },
  { name: "Vercel", href: "https://vercel.com/", icon: "/dev/vercel.svg" },
  { name: "Next.js", href: "https://nextjs.org/", icon: "/dev/nextjs.svg" },
  { name: "Neon", href: "https://neon.com/", icon: "/dev/neon.png" },
  { name: "Docker", href: "https://www.docker.com/", icon: "/dev/docker.svg" },
  {
    name: "Kubernetes",
    href: "https://kubernetes.io/",
    icon: "/dev/kubernetes.svg",
  },
  { name: "AWS", href: "https://aws.amazon.com/", icon: "/dev/aws.png" },
];

const LEARN_TOOLS: MenuLink[] = [
  {
    name: "VS Code",
    href: "https://code.visualstudio.com/",
    icon: "/learn/vscode.png",
  },
  {
    name: "Evernote",
    href: "https://evernote.com/",
    icon: "/learn/evernote.svg",
  },
  { name: "Notion", href: "https://www.notion.com/", icon: "/learn/notion.svg" },
  {
    name: "CLASS101",
    href: "https://class101.net/",
    icon: "/learn/class101.png",
  },
];

const MENUS: Record<MenuKey, { title: string; links: MenuLink[] }> = {
  ai: { title: "AI 도구", links: AI_TOOLS },
  dev: { title: "개발 도구", links: DEV_TOOLS },
  learn: { title: "학습", links: LEARN_TOOLS },
};
const MENU_HEIGHT = 420;

const LEARN_ITEM: RemoteItem = {
  label: "학습",
  icon: (
    <>
      <path d="M12 7v14" />
      <path d="M3 18V5h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v13h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
    </>
  ),
};

const SOCIAL_ITEMS: RemoteItem[] = [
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

const MAIL_ITEM: RemoteItem = {
  label: "메일 보내기",
  icon: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </>
  ),
};

function RemoteButton({
  item,
  active = false,
  expanded,
  onClick,
}: {
  item: RemoteItem;
  active?: boolean;
  expanded?: boolean;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}) {
  const icon = (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {item.icon}
    </svg>
  );

  if (item.href) {
    return (
      <a
        aria-label={item.label}
        className="remote-button"
        href={item.href}
        rel="noopener noreferrer"
        target="_blank"
        title={item.label}
      >
        {icon}
      </a>
    );
  }

  return (
    <button
      aria-current={active ? "page" : undefined}
      aria-expanded={expanded}
      aria-haspopup={expanded === undefined ? undefined : "menu"}
      aria-label={item.label}
      className={
        active || expanded ? "remote-button active" : "remote-button"
      }
      onClick={onClick}
      title={item.label}
      type="button"
    >
      {icon}
    </button>
  );
}

const HOME_ITEM: RemoteItem = {
  label: "홈",
  icon: (
    <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
  ),
};

export default function Remote({
  homeActive,
  onHome,
}: {
  homeActive: boolean;
  onHome: () => void;
}) {
  const [contactOpen, setContactOpen] = useState(false);
  const [menu, setMenu] = useState<{ key: MenuKey; top: number } | null>(
    null,
  );
  const menuOpen = menu !== null;

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnOutsidePress(event: PointerEvent) {
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest(".remote-menu, [aria-haspopup]")
      ) {
        return;
      }
      setMenu(null);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenu(null);
    }
    document.addEventListener("pointerdown", closeOnOutsidePress);
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeMenu);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePress);
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeMenu);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenu(null);
  }

  function toggleMenu(key: MenuKey, event: MouseEvent<HTMLButtonElement>) {
    if (menu?.key === key) {
      setMenu(null);
      return;
    }
    const top = event.currentTarget.getBoundingClientRect().top;
    setMenu({
      key,
      top: Math.max(8, Math.min(top, window.innerHeight - MENU_HEIGHT - 8)),
    });
  }

  return (
    <>
    <nav className="remote" aria-label="빠른 메뉴">
      <RemoteButton active={homeActive} item={HOME_ITEM} onClick={onHome} />
      {MENU_ITEMS.map((item) => (
        <RemoteButton item={item} key={item.label} />
      ))}
      <hr className="remote-divider" />
      <RemoteButton
        expanded={menu?.key === "ai"}
        item={AI_ITEM}
        onClick={(event) => toggleMenu("ai", event)}
      />
      <RemoteButton
        expanded={menu?.key === "dev"}
        item={DEV_ITEM}
        onClick={(event) => toggleMenu("dev", event)}
      />
      <RemoteButton
        expanded={menu?.key === "learn"}
        item={LEARN_ITEM}
        onClick={(event) => toggleMenu("learn", event)}
      />
      <div className="remote-spacer" />
      {SOCIAL_ITEMS.map((item) => (
        <RemoteButton item={item} key={item.label} />
      ))}
      <RemoteButton item={MAIL_ITEM} onClick={() => setContactOpen(true)} />
    </nav>
    {menu && (
      <div
        aria-label={MENUS[menu.key].title}
        className="remote-menu"
        role="menu"
        style={{ top: menu.top }}
      >
        <p>{MENUS[menu.key].title}</p>
        {MENUS[menu.key].links.map((tool) => (
          <a
            href={tool.href}
            key={tool.name}
            onClick={closeMenu}
            rel="noopener noreferrer"
            role="menuitem"
            target="_blank"
          >
            <img src={tool.icon} alt="" />
            {tool.name}
          </a>
        ))}
      </div>
    )}
    {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    </>
  );
}
