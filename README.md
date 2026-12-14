# DaolFormdiIDE

Formdi 레거시 프로젝트를 로컬에서 편집하고 프로젝트 workspace와 폴더 기반 브랜치를 관리하는 웹 IDE MVP.

## 기능
- 프로젝트 폴더를 열면 기본 workspace를 프로젝트 내부 `workspace/`로 설정
- Workspace 설정에서 프로젝트 내부 다른 폴더로 변경 가능, 설정 파일 `workspace/.daolformdiide.json`에 저장
- 프로젝트 파일 트리 / Monaco Editor / Ctrl+S 저장
- 브랜치 생성: 선택한 기준 폴더를 workspace/branches/<name>으로 물리 복사
- 브랜치 비교: 프로젝트 또는 브랜치 폴더 두 개를 상대 경로 기준 비교 (동일/수정/A에만/B에만)

## 실행
Node.js 18 이상 권장.

```bash
npm install
npm run install:client
npm run dev
```
브라우저에서 http://localhost:5173 접속.

## 주의
브랜치는 Git 브랜치가 아니라 실제 디렉터리 복사본입니다. 브랜치 생성 시 디스크 용량이 추가로 필요합니다. 현재 설정/브랜치 목록은 로컬 서버 프로세스와 프로젝트 내 설정 파일에 의존합니다.
