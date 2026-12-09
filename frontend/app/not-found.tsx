"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// 없는 주소는 기존처럼 메인 화면으로 보낸다.
export default function NotFound() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/");
  }, [router]);

  return null;
}
