// 백엔드(FastAPI) 경로(예: "/auth/login")를 받아 요청할 주소를 만든다.
// 브라우저는 같은 Next.js 서버의 /api/...로 요청하고, next.config.ts의 rewrites가 FastAPI로 넘긴다.
export function apiUrl(path: string): string {
  return `/api${path}`;
}

export function hasErrorDetail(value: unknown): value is { detail: string } {
  return (
    typeof value === "object" &&
    value !== null &&
    "detail" in value &&
    typeof value.detail === "string"
  );
}
