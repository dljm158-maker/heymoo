import type { ReactNode } from "react";
import { AdminLock } from "@/components/site/admin-lock";
import { RemoteSidebar } from "@/components/site/remote-sidebar";
import { SiteHeader } from "@/components/site/site-header";

// 왼쪽 사이드 메뉴와 상단 헤더를 함께 쓰는 화면들(로그인 화면 제외)
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="pl-[84px]">
      <AdminLock />
      <RemoteSidebar />
      <SiteHeader />
      {children}
    </div>
  );
}
