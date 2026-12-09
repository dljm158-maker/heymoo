import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PersistStorage } from "zustand/middleware";

export type Theme = "light" | "dark";

// app/layout.tsx의 첫 화면 스크립트도 같은 키를 읽는다.
export const THEME_STORAGE_KEY = "meetmooai-theme";

type ThemeState = {
  theme: Theme;
  toggleTheme: () => void;
};

type PersistedTheme = Pick<ThemeState, "theme">;

// localStorage에는 기존처럼 "light" / "dark" 문자열만 저장한다.
// 저장소를 쓸 수 없으면 선택이 새로고침 후 유지되지 않을 뿐, 화면 전환은 동작한다.
const themeStorage: PersistStorage<PersistedTheme> = {
  getItem: (name) => {
    try {
      const stored = localStorage.getItem(name);
      return stored === "dark" || stored === "light"
        ? { state: { theme: stored } }
        : null;
    } catch {
      return null;
    }
  },
  setItem: (name, value) => {
    try {
      localStorage.setItem(name, value.state.theme);
    } catch {
      // 저장 실패는 무시한다(위 설명 참고).
    }
  },
  removeItem: (name) => {
    try {
      localStorage.removeItem(name);
    } catch {
      // 저장 실패는 무시한다(위 설명 참고).
    }
  },
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "light",
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
    }),
    {
      name: THEME_STORAGE_KEY,
      storage: themeStorage,
      partialize: (state) => ({ theme: state.theme }),
      // 서버 렌더링 결과와 맞추기 위해 브라우저에서 화면을 붙인 뒤 직접 불러온다(ThemeSync).
      skipHydration: true,
    },
  ),
);
