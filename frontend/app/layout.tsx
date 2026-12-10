import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ThemeSync } from "@/components/theme-sync";
import { THEME_STORAGE_KEY } from "@/lib/stores/theme-store";
import "./globals.css";

export const metadata: Metadata = {
  title: "meetmooai",
  icons: { icon: "/logo/favicon-inverted.png?v=4" },
};

// 저장된 테마를 첫 화면을 그리기 전에 적용해, 다크 모드 사용자에게 밝은 화면이 잠깐 보이지 않게 한다.
const THEME_SCRIPT = `try{if(localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <ThemeSync />
        {children}
      </body>
    </html>
  );
}
