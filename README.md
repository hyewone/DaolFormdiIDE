# DaolFormdiIDE

Formdi legacy project local IDE MVP.

## 기능
- 기본 workspace는 프로젝트 내부 `workspace/`
- 프로젝트 내부 workspace 폴더 사용자 지정 및 설정 저장
- 파일 탐색 / Monaco 편집 / Ctrl+S
- 폴더 복사 방식 브랜치 생성, 브랜치 폴더 비교
- GitHub Pages 웹 미리보기 자동 배포 워크플로우 포함

## 웹 미리보기 배포
GitHub 저장소 Settings → Pages → Build and deployment → Source를 **GitHub Actions**로 설정하세요. 이후 Actions 탭의 Deploy web preview 실행 또는 main에 push하면 배포됩니다.
예상 URL: https://hyewone.github.io/DaolFormdiIDE/

Pages 미리보기는 프론트엔드 UI만 보여줍니다. 로컬 디스크 접근, 저장, 브랜치 생성/비교 API는 Node 서버가 필요하며 GitHub Pages에서는 작동하지 않습니다. 모든 실제 프로젝트 파일은 사용자 PC에서 실행하는 로컬 버전에서 처리합니다.

## 로컬 실행
Node.js 18 이상:
```bash
npm install
npm run install:client
npm run dev
```
