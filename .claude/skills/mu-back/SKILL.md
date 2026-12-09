---
name: mu-back
description: "백엔드 서버를 실행하는 명령어"
disable-model-invocation: true
---

```
cd backend
conda init powershell
& "$(conda info --base)\shell\condabin\conda-hook.ps1"
conda activate venv
conda env list
python -m pip install -r requirements.txt
python -m uvicorn main:app --host 127.0.0.1 --port 8080 --reload
```

## 필수 규칙 (MUST)

- 반드시(MUST) PowerShell 환경에서 명령어를 실행해야 합니다.
- 반드시(MUST) 프로젝트의 backend 디렉터리에서 실행해야 합니다.
- 반드시(MUST) 위에 정의된 명령어 순서대로 실행해야 합니다.
- 반드시(MUST) Conda 초기화 및 환경 설정을 완료한 후 venv 가상환경을 활성화해야 합니다.
- 반드시(MUST) conda env list를 통해 venv 가상환경의 활성화 상태를 확인해야 합니다.
- 반드시(MUST) requirements.txt를 기준으로 의존성 패키지를 설치해야 합니다.
- 반드시(MUST) 의존성 패키지 설치가 정상적으로 완료된 후 Uvicorn 서버를 실행해야 합니다.
- 반드시(MUST) 호스트 주소는 127.0.0.1, 포트 번호는 8080으로 유지해야 합니다.
- 반드시(MUST) --reload 옵션을 포함하여 코드 변경사항이 자동으로 반영되도록 해야 합니다.
- 명령어 실행 중 오류가 발생하면 반드시(MUST) 실행을 중단하고 오류 원인을 보고해야 합니다.
- 반드시(MUST) 백엔드 서버가 정상적으로 실행되었는지 확인해야 합니다.
- 서버 실행 완료 후 접속 가능한 URL을 반드시(MUST) 안내해야 합니다.
- 실행 중인 서버를 임의로 종료하지 마십시오(NEVER).
- 사용자의 요청 없이 가상환경을 생성하거나 삭제하지 마십시오(NEVER).
- 사용자의 요청 없이 소스 코드 및 환경설정 파일을 수정하지 마십시오(NEVER).
- 환경변수, API Key, 토큰 등 민감한 정보를 외부에 노출하지 마십시오(NEVER).