---
name: mu-git
description: "깃허브에 푸시하는 명령어"
disable-model-invocation: true
---


```
git add .
git commit -m "$message"
git push
```

## 필수 규칙 (MUST)
커밋 메시지 자동 생성
1. $message는 사용자가 주지 않는다. Claude가 매번 이번 변경 내용을 보고 새로 만든다. 이전 커밋 메시지나 고정 문구를 다시 쓰지 않는다.

2. 메시지를 만들기 전에 반드시 git status와 git diff --staged(add 이후)를 확인하고, 실제로 바뀐 파일과 내용에 근거해서 쓴다. 대화 맥락(방금 한 작업의 목적)도 함께 반영한다.

3. 형식은 Conventional Commits를 따른다: <type>(<scope>): <요약>
type: feat, fix, refactor, docs, test, chore, style, perf 중 하나
scope: 바뀐 계층 또는 바운디드 컨텍스트 (예: domain, application, infra, interface, frontend, app)
요약: 한국어, 50자 이내, 무엇을 왜 바꿨는지가 드러나게. 마침표 없음.

4. 변경이 여러 성격이면 본문(빈 줄 뒤)에 - 목록으로 항목별 변경을 적는다.

5. 사용자가 메시지를 직접 지정하면 그 메시지를 우선한다.

실행 전 안전 확인
6. 변경 사항이 없으면 커밋하지 않고 "변경 없음"이라고 알린다.

7. .env, 키·토큰·비밀번호가 담긴 파일, credentials.json, 대용량 데이터 파일이 스테이징되면 커밋 전에 멈추고 사용자에게 알린다.

8. 현재 브랜치가 main/master이면 푸시 전에 사용자에게 확인을 받는다.

9. --force 푸시는 절대 하지 않는다.

실행 후 보고
10. git push가 실패하면(원격 변경, 인증 오류 등) 원인을 짧게 설명하고 해결 방법을 제시한다. 임의로 rebase나 reset을 하지 않는다.

11. 완료되면 사용한 커밋 메시지, 브랜치, 커밋 해시를 한 줄씩 보고한다.