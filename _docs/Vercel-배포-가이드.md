# Vercel에 FastAPI 백엔드 배포하기 — 복습용 가이드

> 비전공자 기준으로 정리한 문서입니다. "왜 이렇게 하는지"를 먼저 이해하고, 그다음 순서를 따라 하세요.

---

## 1. 큰 그림: 식당에 비유하기

| 실제 용어 | 식당 비유 | 우리 프로젝트에서 |
|---|---|---|
| 프런트엔드 (Next.js) | **홀(손님이 보는 공간)** — 메뉴판, 테이블 | `frontend/` 폴더. 사용자가 브라우저로 보는 화면 |
| 백엔드 (FastAPI) | **주방** — 주문을 받아 요리 | `backend/` 폴더. 계산·로그인·메일 처리 |
| Supabase | **식자재 창고** | 회원 정보·데이터 저장소 |
| GitHub | **레시피 보관함** | 코드가 저장되는 곳 |
| Vercel | **건물 임대 + 자동 개업 서비스** | GitHub 코드를 가져가 인터넷에 열어 주는 곳 |

손님(브라우저)은 **홀에서만 주문**하고, 홀은 **주방에만** 주문서를 넘기며, **창고는 주방만** 들어갈 수 있습니다.

```
브라우저(손님) → 프런트엔드(홀) → 백엔드(주방) → Supabase(창고)
```

이 규칙 덕분에 창고 열쇠(Supabase 키)가 손님 손에 들어가지 않습니다.

---

## 2. 핵심 개념 5가지

### ① 저장소 하나, Vercel 프로젝트 둘 — "Root Directory"
GitHub 저장소(`heymumu`) 안에는 `frontend/`와 `backend/` 두 폴더가 있습니다.
Vercel에 프로젝트를 **두 개** 만들고, 각각에게 "너는 이 폴더만 봐"라고 알려 주는 설정이 **Root Directory**입니다.

- 프런트 프로젝트 → Root Directory = `frontend`
- 백엔드 프로젝트 → Root Directory = `backend`

같은 레시피 보관함에서 홀 레시피와 주방 레시피를 따로 꺼내 가는 셈입니다.

### ② Vercel은 FastAPI를 "자동으로" 알아본다
Vercel은 `backend/` 폴더 안에서 두 가지를 찾습니다.
- `requirements.txt` → "이 재료(파이썬 패키지)들을 설치해야 하는구나"
- `main.py` 안의 `app = FastAPI()` → "여기가 주방 입구구나"

그래서 컴퓨터에서 치던 `uvicorn main:app ...` 실행 명령을 Vercel에서는 칠 필요가 없습니다.

> **서버리스(Serverless)란?** 주방을 24시간 켜 두지 않고, **주문이 들어올 때만 불을 켜는** 방식입니다.
> 그래서 오랫동안 아무도 안 쓰다가 처음 접속하면 1~2초 느릴 수 있습니다(콜드 스타트).
> 같은 이유로 몇 시간씩 걸리는 작업(AI 학습 등)에는 맞지 않습니다.

### ③ 환경변수 = 코드에 적지 않는 비밀 메모
비밀번호·키·주소처럼 **장소마다 달라지거나 숨겨야 하는 값**은 코드에 직접 쓰지 않고 "환경변수"로 따로 넣습니다.

- 내 컴퓨터: `backend/.env` 파일에 적어 둠 (GitHub에는 **올라가지 않음** — `.gitignore`가 막아 줌)
- Vercel: 프로젝트 **Settings → Environment Variables** 화면에 직접 입력

`.env`가 GitHub에 안 올라가니, Vercel은 그 내용을 모릅니다. 그래서 **Vercel 화면에 같은 값을 다시 넣어 줘야** 합니다.

### ④ CORS = 주방의 "출입 허용 명단"
프런트(`○○.vercel.app`)와 백엔드(`△△.vercel.app`)는 **주소가 다릅니다**.
브라우저는 보안을 위해 "다른 주소로 보낸 요청의 답"을 기본적으로 막습니다.
백엔드가 **"이 주소에서 온 주문은 받아도 돼"** 라고 명단을 보여 줘야 브라우저가 통과시킵니다. 이 명단이 CORS 설정입니다.

우리 코드(`backend/main.py`)는 기본 명단에 아래 주소를 이미 넣어 두었습니다.
- `http://localhost:5173`, `http://127.0.0.1:5173` (내 컴퓨터 개발용)
- `https://meetmooai.com`, `https://www.meetmooai.com` (실제 도메인)

여기에 없는 주소(예: `https://heymumu.vercel.app`)는 **Vercel 환경변수 `CORS_ALLOW_ORIGINS`** 에 넣으면 추가됩니다. 코드를 고칠 필요가 없습니다.
여러 개면 쉼표로 구분합니다: `https://a.vercel.app,https://b.vercel.app`

> 인스타 예시는 `allow_methods=["*"]`(모든 방식 허용)이지만, 우리 코드는 실제로 쓰는 `GET`, `POST`만 허용합니다. 필요한 만큼만 열어 두는 쪽이 더 안전합니다.

### ⑤ 프런트의 백엔드 주소는 "빌드할 때 굳는다"
프런트가 주방 주소를 아는 방법은 환경변수 `NEXT_PUBLIC_API_BASE_URL` 입니다.
(인스타 예시의 `NEXT_PUBLIC_API_URL`과 이름만 다르고 같은 역할입니다. **우리 프로젝트는 `NEXT_PUBLIC_API_BASE_URL`** 을 씁니다.)

`NEXT_PUBLIC_`으로 시작하는 값은 프런트를 **만들 때(빌드) 화면 코드 안에 박제**됩니다.
→ 이 값을 바꾸면 **반드시 프런트를 다시 배포(Redeploy)** 해야 반영됩니다.
→ 이 값은 손님에게도 보이므로 **비밀 값은 절대 `NEXT_PUBLIC_`으로 넣지 않습니다.**

---

## 3. 실제 순서 (왜 이 순서인가?)

순서에는 이유가 있습니다. **주소가 생겨야 그 주소를 다른 쪽에 알려 줄 수 있기 때문**입니다.

```
백엔드 배포 → 백엔드 주소 생김 → 프런트에 그 주소 입력 → 프런트 주소 확인 → 백엔드 CORS에 프런트 주소 입력
```

### 1단계. GitHub에 코드 올리기
`frontend/`와 `backend/`가 들어 있는 저장소를 GitHub에 push 합니다.

### 2단계. 파일 확인
- `backend/main.py`에 `app = FastAPI()` 가 있는지
- `backend/requirements.txt`에 `fastapi`가 있는지

### 3단계. Vercel에서 저장소 가져오기
vercel.com 로그인 → **Add New… → Project** → GitHub 저장소 `heymumu` 옆 **Import**

### 4단계. Root Directory를 `backend`로
- Project Name: 예) `heymumu-backend`
- Root Directory: **Edit** → `backend` 선택
- Framework Preset: FastAPI (자동으로 잡힘. 안 잡히면 Other)
- **Environment Variables** 펼쳐서 아래 입력 (값은 `backend/.env`에서 복사)

| 이름 | 내용 |
|---|---|
| `SUPABASE_URL` | Supabase 프로젝트 주소 |
| `SUPABASE_PUBLISHABLE_KEY` | Supabase 공개 키 |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` | 문의 메일 발송용 (쓰는 경우만) |
| `CONTACT_RECIPIENT` | 문의 메일 받을 주소 (쓰는 경우만) |

→ **Deploy** 클릭

### 5단계. 백엔드 주소 확인
배포가 끝나면 `https://heymumu-backend-xxxx.vercel.app` 같은 주소가 생깁니다.
브라우저에서 **`주소/docs`** 를 열어 보세요. API 목록(Swagger) 화면이 나오면 주방이 정상 개업한 것입니다.
`주소/titanic` 을 열어 데이터가 나오면 실제 요리도 잘 되는 것입니다.

### 6단계. 프런트 환경변수 + CORS
1. **프런트** Vercel 프로젝트 → Settings → Environment Variables
   - `NEXT_PUBLIC_API_BASE_URL` = 5단계 백엔드 주소 (**끝에 `/` 없이**)
   - Deployments 탭 → 최신 배포 `⋯` → **Redeploy** (⑤번 개념 때문에 필수)
2. **백엔드** Vercel 프로젝트 → Settings → Environment Variables
   - `CORS_ALLOW_ORIGINS` = 프런트 주소 (예: `https://heymumu.vercel.app`, **끝에 `/` 없이**)
   - 프런트가 `meetmooai.com`으로만 접속된다면 이미 명단에 있으므로 생략 가능
   - **Redeploy**

### 마지막 확인
배포된 프런트 화면에서 타이타닉 페이지·로그인을 써 봅니다.
브라우저에서 `F12` → **Network** 탭을 열면 요청이 백엔드 주소로 가는지 볼 수 있습니다.

---

## 4. 이럴 땐 이렇게 (문제 해결)

| 증상 | 원인 (비유) | 해결 |
|---|---|---|
| 콘솔에 빨간 `CORS` 에러 | 주방 출입 명단에 홀 주소가 없음 | `CORS_ALLOW_ORIGINS` 철자·`https`·끝 `/` 확인 후 백엔드 Redeploy |
| 프런트가 `127.0.0.1:8080`으로 요청 | 홀이 아직 옛날 주방 주소를 들고 있음 | `NEXT_PUBLIC_API_BASE_URL` 넣은 뒤 프런트 Redeploy 했는지 확인 |
| 로그인 시 "Supabase URL… 설정해 주세요" (503) | 주방에 창고 열쇠가 없음 | 백엔드 프로젝트에 Supabase 환경변수 입력 후 Redeploy |
| 백엔드 배포 실패 / `ModuleNotFoundError` | 주방이 엉뚱한 폴더를 보고 있거나 재료 목록 누락 | Root Directory가 `backend`인지, `requirements.txt`에 패키지가 다 있는지 확인 |
| 처음 접속만 느림 | 주문 들어올 때 불 켜는 중(콜드 스타트) | 정상. 두 번째부터 빨라짐 |

---

## 5. 한 줄 요약

> **GitHub에 올리고 → Vercel이 `backend` 폴더만 가져가 FastAPI를 자동 실행 → 서로의 주소를 환경변수로 알려 주고(프런트엔 백엔드 주소, 백엔드 CORS엔 프런트 주소) → 값을 바꿨으면 Redeploy.**
