"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/lib/stores/theme-store";

// 저장된 테마를 불러오고, 테마가 바뀔 때마다 <html data-theme>에 반영한다.
// 첫 화면의 테마는 app/layout.tsx의 스크립트가 미리 적용해 둔다.
export function ThemeSync() {
  useEffect(() => {
    const unsubscribe = useThemeStore.subscribe((state) => {
      document.documentElement.dataset.theme = state.theme;
    });
    void useThemeStore.persist.rehydrate();
    return unsubscribe;
  }, []);

  return null;
}
