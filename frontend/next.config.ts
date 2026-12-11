import type { NextConfig } from "next";

// 백엔드(FastAPI) 주소. Next.js 서버만 읽고 브라우저에는 보내지 않는다.
// 배포 환경에서는 NEXT_PUBLIC_API_BASE_URL(또는 Vite 시절의 VITE_API_BASE_URL)로 지정하고,
// 지정하지 않으면 로컬 개발용 주소를 쓴다.
const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  process.env.VITE_API_BASE_URL ||
  "http://127.0.0.1:8080"
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  // 브라우저가 보낸 /api/... 요청을 Next.js 서버가 FastAPI로 넘긴다. (예: /api/auth/login → {API_BASE_URL}/auth/login)
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${API_BASE_URL}/:path*`,
      },
    ];
  },
  // 개발 모드(next dev)에서만 보이는 Next.js 배지. 왼쪽 아래 사이드바 메일 버튼을 가리지 않게 오른쪽 아래에 둔다.
  devIndicators: {
    position: "bottom-right",
  },
};

export default nextConfig;
