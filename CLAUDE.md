# 프로젝트 작업 하네스

## 구현 원칙

- 변경 전에 관련 화면, API, 백엔드 처리와 현재 데이터 흐름을 확인한다.
- 추측으로 동작을 추가하지 않는다. 근본 원인을 가장 작은 변경으로 해결한다.
- 요청과 무관한 리팩터링, 추상화, 의존성 추가를 피한다.
- 오류를 숨기거나 성공처럼 처리하지 않는다. 입력 검증, 외부 API 오류, 네트워크 오류를 명시적으로 처리한다.
- 변경 후에는 요구된 동작을 검증하는 가장 작은 관련 빌드·테스트를 실행하고, 결과와 미검증 항목을 보고한다.

## 데이터 경로 불변 조건

- 브라우저에서 Supabase SDK나 Supabase REST API를 직접 호출하지 않는다. 프런트엔드에는 Supabase URL, 키, 비밀번호를 설정하지 않는다.
- 사용자 입력은 `프런트엔드 → FastAPI → Supabase` 경로로만 전달한다. 백엔드는 입력을 검증하고 필요한 Supabase Auth 또는 데이터 작업을 수행한다.
- Supabase 응답은 `Supabase → FastAPI → 프런트엔드` 경로로만 전달한다. 백엔드는 응답을 검증·정규화하고, 프런트엔드는 백엔드 응답만 표시한다.
- Supabase에 저장해야 하는 입력은 백엔드에서 저장 결과를 확인한 뒤 성공 응답을 반환한다. 요청을 보냈다는 사실만으로 성공 처리하지 않는다.
- 비밀번호는 Supabase Auth 요청에만 사용한다. 로그, 데이터베이스 테이블, 오류 응답, 분석 이벤트에 기록하거나 포함하지 않는다.

## Supabase 설정과 보안

- 백엔드만 `backend/.env`에서 `SUPABASE_URL` 및 `SUPABASE_PUBLISHABLE_KEY` 또는 `SUPABASE_ANON_KEY`를 읽는다.
- `service_role` 또는 secret key를 브라우저에 노출하거나 일반 사용자 인증에 사용하지 않는다. `.env` 파일과 실제 키 값은 커밋하거나 출력하지 않는다.
- 운영 환경의 Supabase 통신은 HTTPS를 사용한다. 외부 요청의 timeout, 오류 상태, 응답 형식을 명시적으로 처리한다.
- 자동 테스트는 Supabase 요청을 mock 처리하고 실제 자격 증명이나 사용자 비밀번호를 사용하지 않는다.

## 데이터 경로 변경 검증

- 백엔드 테스트에서 Supabase 요청의 경로·메서드·전달 데이터와 성공/실패 응답 매핑을 검증한다.
- 프런트엔드에서는 브라우저 요청이 FastAPI로만 향하고, 백엔드 응답 및 오류 문구가 올바르게 표시되는지 검증한다.
- 변경 후 프런트엔드 빌드와 관련 백엔드 테스트를 실행한다. 테스트가 없는 경로는 mock 또는 로컬 검증으로 확인하고 실제 Supabase 검증과 구분해 보고한다.

# 기술 스택 및 코드 품질 불변 규칙

## 표준 기술 스택

- Framework: Next.js App Router
- Language: TypeScript
- UI: shadcn/ui
- CSS: Tailwind CSS
- Global State: Zustand
- Icon: Lucide React
- Backend: FastAPI
- Database / Auth: Supabase
- Package Manager: npm
- Linter: ESLint

## 기존 코드 리팩터링

- 기존 React/Vite 기반 프론트엔드를 Next.js App Router 기반으로 전환한다.
- 표준 기술 스택과 일치하지 않는 기존 코드는 리팩터링한다.
- 기존 UI 컴포넌트는 shadcn/ui와 Tailwind CSS 기반으로 전환한다.
- 클라이언트 전역 상태는 Zustand로 통합한다.
- 역할이 중복되는 기존 라이브러리는 대체 후 제거한다.
- 기존 서비스의 기능과 비즈니스 로직은 유지한다.
- FastAPI를 통한 Supabase 단일 게이트웨이 구조는 반드시 유지한다.
- 본 리팩터링은 외과적 수정 원칙의 승인된 예외로 적용하되, 전환에 필요한 범위만 변경한다.

## 의존성 통제

- 표준 기술 스택을 임의로 변경하지 않는다.
- 기존 표준 라이브러리와 컴포넌트를 우선 재사용한다.
- 표준 기술 스택으로 전환하는 데 필요한 의존성 설치 및 제거는 허용한다.
- 그 외 신규 라이브러리 설치 및 버전 변경은 사용자 승인을 받는다.
- shadcn/ui 공식 필수 의존성은 허용한다.
- MUI, Ant Design, Chakra UI, Bootstrap, Redux, Jotai, Recoil, MobX, styled-components 등 표준 기술과 역할이 중복되는 라이브러리의 설치 및 사용을 금지한다.

## 코드 품질 통제

- TypeScript strict 모드를 강제한다.
- 명시적 any 및 타입 검사 우회를 금지한다.
- ESLint Error 0, Warning 0을 강제한다.
- eslint-disable, @ts-ignore, @ts-nocheck 사용을 금지한다.
- 미사용 변수 및 import를 제거한다.
- React Hooks 규칙을 엄격하게 준수한다.
- ESLint 검사 대상에서 소스 파일을 임의로 제외하지 않는다.
- 오류 해결을 목적으로 검사 규칙을 완화하거나 비활성화하지 않는다.
- 하네스 및 품질 검증 설정을 사용자 승인 없이 변경하지 않는다.

## Next.js 개발 규칙

- Server Component를 우선 사용한다.
- 필요한 경우에만 Client Component를 사용한다.
- 지역 상태는 React 기본 기능으로 관리한다.
- 클라이언트 전역 상태는 Zustand로 관리한다.
- 모든 업무 데이터 및 인증 요청은 FastAPI를 경유한다.
- Next.js 내부에 FastAPI의 비즈니스 로직을 중복 구현하지 않는다.

## 작업 완료 검증

- 미승인 의존성 및 금지 라이브러리 검사
- ESLint Error 0, Warning 0 검사
- TypeScript 타입 검사
- Production Build 검사
- 기존 기능 및 API 연동 회귀 검사

- 모든 검증을 통과해야 작업 완료로 판단한다.
- 검증하지 못한 항목은 사유와 함께 보고한다.
- 설정을 수정하여 코드를 통과시키지 않는다.
- 코드를 수정하여 설정을 통과시킨다.