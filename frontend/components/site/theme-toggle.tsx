"use client";

import { Switch } from "@/components/ui/switch";
import { useThemeStore } from "@/lib/stores/theme-store";

export function ThemeToggle() {
  const dark = useThemeStore((state) => state.theme === "dark");
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <Switch
      aria-label="다크 모드"
      checked={dark}
      className="flex-none border-2 border-[#c9ccd6] p-[3px] transition-colors data-[size=default]:h-9 data-[size=default]:w-[70px] data-checked:border-[#4a4e66] data-checked:bg-[#2a2d40] data-unchecked:bg-[#e9eaf0] dark:data-unchecked:bg-[#e9eaf0] motion-reduce:transition-none"
      onCheckedChange={toggleTheme}
      thumbClassName="grid place-items-center bg-[#4d5170] text-white group-data-[size=default]/switch:size-[26px] group-data-[size=default]/switch:data-checked:translate-x-[34px] data-checked:bg-[#5a5e7a] dark:data-checked:bg-[#5a5e7a] dark:data-unchecked:bg-[#4d5170] motion-reduce:transition-none"
      title={dark ? "라이트 모드로 전환" : "다크 모드로 전환"}
    >
      <svg
        aria-hidden="true"
        className="size-[18px] fill-current stroke-current stroke-2 [stroke-linecap:round]"
        viewBox="0 0 24 24"
      >
        {dark ? (
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4.5" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
          </>
        )}
      </svg>
    </Switch>
  );
}
