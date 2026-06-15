# Codex + Vercel + 카카오톡 공유 배포 매뉴얼

## 1. 목표

이 패키지의 목표는 `index.html` 퀴즈를 카카오톡에서 링크 클릭 즉시 열리는 웹앱 형태로 배포하는 것입니다.

핵심은 다음 3가지입니다.

1. 로컬 HTML 파일 공유가 아니라 Vercel HTTPS URL로 배포
2. Kakao JavaScript SDK의 `Kakao.Share.sendDefault()` 사용
3. 공유 URL에 `unit`, `lesson` 값을 포함해 원하는 단원으로 바로 진입

## 2. Codex 실행방법

### 방법 A. ChatGPT 안의 Codex 사용

1. GitHub 저장소를 생성합니다.
2. 이 패키지 압축을 풀어 저장소에 업로드합니다.
3. Codex를 열고 해당 저장소를 연결합니다.
4. `CODEX_PROMPT.txt` 내용을 Codex에 붙여넣습니다.
5. Codex가 수정한 내용을 확인합니다.
6. 변경사항을 commit합니다.

### 방법 B. Codex CLI 사용

Windows PowerShell 또는 터미널에서 실행합니다.

```bash
npm install -g @openai/codex
```

프로젝트 폴더로 이동합니다.

```bash
cd rainbows-orange-codex-vercel-package
codex
```

Codex가 열리면 `CODEX_PROMPT.txt` 내용을 붙여넣습니다.

## 3. Vercel 배포 방법

1. Vercel 접속
2. `Add New` → `Project`
3. GitHub 저장소 선택
4. 설정값 입력

| 항목 | 설정값 |
|---|---|
| Framework Preset | Other 또는 No Framework |
| Build Command | `npm run build` |
| Output Directory | `dist` |

5. 환경변수 등록

```text
KAKAO_JS_KEY=카카오 Developers JavaScript 키
SITE_URL=https://실제-vercel-production-url.vercel.app
```

6. Deploy 클릭
7. 배포 완료 후 Production URL 확인
8. `SITE_URL` 값을 실제 Production URL로 다시 맞춘 뒤 Redeploy

## 4. Kakao Developers 설정

1. Kakao Developers 접속
2. `내 애플리케이션` 선택
3. 앱 생성
4. `앱 키`에서 JavaScript 키 복사
5. `플랫폼`에서 Web 플랫폼 등록
6. 사이트 도메인에 Vercel Production URL 입력

예시:

```text
https://rainbows-orange-quiz.vercel.app
```

## 5. 카카오톡 테스트 방법

### 기본 링크 테스트

1. Vercel Production URL 복사
2. 카카오톡 `나와의 채팅`에 붙여넣기
3. 링크 클릭
4. 퀴즈 첫 화면이 열리는지 확인

### 특정 단원 링크 테스트

```text
https://내-vercel주소.vercel.app?unit=3&lesson=2
```

정상이라면 Unit 3 Lesson 2로 바로 진입합니다.

### 공유 버튼 테스트

1. 퀴즈 페이지 접속
2. 원하는 Unit/Lesson 선택
3. 상단 공유 버튼 클릭
4. 카카오톡 공유 버튼 클릭
5. 채팅방 선택 후 전송
6. 받은 링크 클릭
7. 해당 Unit/Lesson이 바로 열리는지 확인

## 6. 홈페이지 문구 한글 예시

```text
ESL Rainbows ORANGE Vol.2 단어 퀴즈

영영정의를 보고 알맞은 영어 단어를 선택하는 인터랙티브 학습 퀴즈입니다.
원하는 Unit과 Lesson을 자유롭게 선택할 수 있으며, 정답 선택 후 모든 보기의 한글 뜻을 확인할 수 있습니다.

학습 방법
1. 왼쪽 메뉴에서 Unit과 Lesson을 선택합니다.
2. 영영정의를 읽고 알맞은 단어를 고릅니다.
3. 힌트가 필요하면 힌트 보기 버튼을 누릅니다.
4. 정답 확인 후 다음 문제로 이동합니다.
5. 결과 화면에서 점수와 복습 목록을 확인합니다.
```

## 7. 오류 점검표

| 증상 | 원인 | 조치 |
|---|---|---|
| 카카오스토리로 공유됨 | 이전 공유 코드 잔존 | `story.kakao.com`, `Kakao.Story` 삭제 |
| 카카오 공유 버튼 무반응 | JavaScript 키 누락 | Vercel 환경변수 확인 |
| 카카오 공유 오류 | 도메인 미등록 | Kakao Developers Web 플랫폼 도메인 등록 |
| 링크 클릭 후 흰 화면 | 빌드 오류 | Vercel Build Log 확인 |
| 특정 단원 진입 안 됨 | query 처리 오류 | `?unit=3&lesson=2` 테스트 |
| 환경변수 수정 반영 안 됨 | Redeploy 미실행 | Vercel에서 Redeploy |
