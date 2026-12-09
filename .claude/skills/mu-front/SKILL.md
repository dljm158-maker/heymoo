---
name: mu-front
description: "프론트엔드 서버를 실행하는 명령어"
disable-model-invocation: true
---


```
cd frontend
npm ci
npm run dev
```

## 필수 규칙 (MUST)

- 반드시(MUST) 프로젝트의 frontend 디렉터리에서 실행해야 합니다.
- 반드시(MUST) cd frontend → npm ci → npm run dev 순서로 실행해야 합니다.
- 반드시(MUST) npm ci가 정상적으로 완료된 후 npm run dev를 실행해야 합니다.
- 명령어 실행 중 오류가 발생하면 반드시(MUST) 실행을 중단하고 오류 원인을 보고해야 합니다.
- 서버가 정상적으로 실행되었는지 반드시(MUST) 확인해야 합니다.
- 서버 실행 완료 후 접속 가능한 URL을 반드시(MUST) 안내해야 합니다.
- 실행 중인 서버를 임의로 종료하지 마십시오(NEVER).
- 사용자의 요청 없이 소스 코드 및 환경설정 파일을 수정하지 마십시오(NEVER).