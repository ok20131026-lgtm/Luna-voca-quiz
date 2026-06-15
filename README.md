# ESL Rainbows ORANGE Vol.2 단어 퀴즈 배포 패키지

이 패키지는 카카오톡에서 링크 클릭 시 인터랙티브 퀴즈 화면이 바로 열리도록 만든 **Vercel 배포용 정적 사이트 패키지**입니다.

## 1. 포함 파일

| 파일/폴더 | 설명 |
|---|---|
| `source-quiz.html` | 원본 퀴즈 HTML 백업 파일 |
| `public/index.template.html` | 배포용 템플릿 HTML. Kakao JavaScript SDK 공유 코드 포함 |
| `public/og-image.png` | 카카오톡 링크 미리보기 이미지 |
| `scripts/build.js` | Vercel 환경변수를 HTML에 삽입하는 빌드 스크립트 |
| `package.json` | 빌드/실행 명령어 |
| `vercel.json` | Vercel 정적 사이트 배포 설정 |
| `CODEX_PROMPT.txt` | Codex에 추가 수정 요청 시 그대로 붙여넣을 문장 |
| `MANUAL.md` | Codex, Vercel, Kakao Developers 작업 매뉴얼 |

## 2. 배포 전 준비 사항

### 2-1. Kakao Developers 설정

1. Kakao Developers 접속
2. `내 애플리케이션` → `애플리케이션 추가하기`
3. 앱 이름 예시: `Rainbows Orange Quiz`
4. 앱 생성 후 `앱 키` 메뉴에서 `JavaScript 키` 복사
5. `플랫폼` → `Web 플랫폼 등록`
6. Vercel 배포 주소 등록

예시:

```text
https://rainbows-orange-quiz.vercel.app
```

주의: 카카오 JavaScript 키는 프론트엔드에서 사용하는 공개 키입니다. **Admin 키는 절대 HTML에 넣지 마세요.**

## 3. Vercel 환경변수

Vercel 프로젝트의 `Settings` → `Environment Variables`에서 아래 2개를 등록합니다.

| 변수명 | 값 예시 | 설명 |
|---|---|---|
| `KAKAO_JS_KEY` | `xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx` | Kakao Developers JavaScript 키 |
| `SITE_URL` | `https://rainbows-orange-quiz.vercel.app` | 실제 Vercel Production URL |

환경변수를 저장한 뒤에는 반드시 **Redeploy**해야 반영됩니다.

## 4. Vercel 배포 설정

Vercel에서 GitHub 저장소를 가져올 때 아래처럼 설정합니다.

| 항목 | 설정값 |
|---|---|
| Framework Preset | Other 또는 No Framework |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | 기본값 유지 |

## 5. 로컬 테스트

```bash
npm install
KAKAO_JS_KEY=테스트키 SITE_URL=http://localhost:3000 npm run build
npm run start
```

브라우저에서 표시되는 주소를 열어 확인합니다.

## 6. 카카오톡 테스트

1. Vercel Production URL을 복사합니다.
2. 카카오톡 `나와의 채팅`에 붙여넣습니다.
3. 링크를 클릭합니다.
4. 퀴즈 화면이 바로 열리는지 확인합니다.
5. 특정 단원 테스트는 아래처럼 URL에 파라미터를 붙입니다.

```text
https://내-vercel주소.vercel.app?unit=3&lesson=2
```

정상 동작 시 Unit 3 Lesson 2 화면으로 바로 진입합니다.

## 7. 점검표

| 증상 | 원인 | 조치 |
|---|---|---|
| 카카오스토리로 열림 | 이전 공유 코드가 남아 있음 | `story.kakao.com`, `Kakao.Story` 코드 삭제 확인 |
| 공유 버튼이 반응 없음 | `KAKAO_JS_KEY` 누락 | Vercel 환경변수 확인 후 Redeploy |
| 카카오톡 공유 오류 | Web 플랫폼 도메인 미등록 | Kakao Developers에 Production URL 등록 |
| 링크 클릭 시 흰 화면 | JS 오류 또는 빌드 오류 | Vercel Build Log, 브라우저 Console 확인 |
| 특정 단원 바로가기 안 됨 | query parameter 처리 오류 | `?unit=3&lesson=2` 테스트 |
| 미리보기 이미지가 안 바뀜 | 카카오 OG 캐시 | 카카오 OG 캐시 초기화 도구 사용 |

## 8. 홈페이지 문구 예시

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
