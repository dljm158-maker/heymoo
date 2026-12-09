import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    // 백엔드(FastAPI) 주소. Vite 시절 배포 환경변수(VITE_API_BASE_URL)도 그대로 받는다.
    NEXT_PUBLIC_API_BASE_URL:
      process.env.NEXT_PUBLIC_API_BASE_URL || process.env.VITE_API_BASE_URL || "",
  },
  // 개발 모드(next dev)에서만 보이는 Next.js 배지. 왼쪽 아래 사이드바 메일 버튼을 가리지 않게 오른쪽 아래에 둔다.
  devIndicators: {
    position: "bottom-right",
  },
};

export default nextConfig;
