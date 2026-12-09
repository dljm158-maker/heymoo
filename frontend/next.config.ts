import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    // 백엔드(FastAPI) 주소. Vite 시절 배포 환경변수(VITE_API_BASE_URL)도 그대로 받는다.
    NEXT_PUBLIC_API_BASE_URL:
      process.env.NEXT_PUBLIC_API_BASE_URL || process.env.VITE_API_BASE_URL || "",
  },
};

export default nextConfig;
