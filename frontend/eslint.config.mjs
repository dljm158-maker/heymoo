import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // 소스 안의 eslint-disable 같은 주석으로 규칙을 끌 수 없게 한다(CLAUDE.md 코드 품질 통제).
    linterOptions: {
      noInlineConfig: true,
    },
    rules: {
      // 타입 검사 우회 주석(@ts-ignore, @ts-nocheck, @ts-expect-error, @ts-check 해제)을 모두 금지한다.
      "@typescript-eslint/ban-ts-comment": [
        "error",
        {
          "ts-expect-error": true,
          "ts-ignore": true,
          "ts-nocheck": true,
          "ts-check": false,
        },
      ],
    },
  },
  // eslint-config-next의 기본 제외 대상(빌드 결과물과 Next.js가 생성하는 파일)만 제외한다.
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
