// 백엔드(FastAPI) 주소.
// 배포 환경에서는 빌드할 때 NEXT_PUBLIC_API_BASE_URL(또는 기존 VITE_API_BASE_URL) 환경변수로 실제 백엔드 주소를 지정한다.
// 지정하지 않으면 로컬 개발용 주소를 쓴다.
export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8080"
).replace(/\/+$/, "");

export function hasErrorDetail(value: unknown): value is { detail: string } {
  return (
    typeof value === "object" &&
    value !== null &&
    "detail" in value &&
    typeof value.detail === "string"
  );
}
