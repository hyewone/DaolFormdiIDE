# DaolFormdiIDE

폼디(Formdi) 레거시 프로젝트를 위한 로컬 파일 탐색·편집·비교 IDE.

## 초기 기능
- 로컬 프로젝트 폴더 열기 및 파일 트리 탐색
- Monaco Editor 기반 코드 편집
- Ctrl+S로 파일 저장
- 두 폴더를 상대 경로 기준으로 비교 (동일/수정됨/A에만/B에만)
- 파일 검색 및 언어별 편집기 하이라이팅

## 실행

```bash
npm install
npm run install:client
npm run dev
```

브라우저에서 http://localhost:5173 접속. 파일시스템 접근은 로컬 Express 서버가 담당하므로 신뢰할 수 있는 컴퓨터에서만 실행하세요.

## 기술 스택
React + TypeScript + Vite · Monaco Editor · Node.js + Express

> 현재 초기 MVP입니다. 폴더 복제/브랜치 관리, 양방향 파일 복사, 고급 diff는 다음 단계로 확장 예정입니다.
