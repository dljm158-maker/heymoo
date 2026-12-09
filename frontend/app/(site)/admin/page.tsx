"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { useAdminStore } from "@/lib/stores/admin-store";

// 로그인 성공으로 들어온 경우에만 보여 준다. 주소로 직접 들어오면 메인으로 보낸다.
export default function AdminPage() {
  const router = useRouter();
  const unlocked = useAdminStore((state) => state.unlocked);

  useEffect(() => {
    if (!unlocked) router.replace("/");
  }, [unlocked, router]);

  if (!unlocked) return null;
  return <AdminDashboard />;
}
