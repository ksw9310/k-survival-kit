# K-Survival Kit

한국에 정착하는 외국인을 위한 다국어 생활 가이드 웹서비스입니다.

[서비스 보기](https://www.ksurvivalkit.com/en)

## 주요 구현 범위

- 다국어 경로와 정착 가이드
- 체크리스트 및 주변 탐색 화면
- 커뮤니티 관련 화면 및 API
- 검색 엔진용 robots 및 sitemap 구성

## 기술 스택

Next.js · React · TypeScript · Supabase

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다. 환경변수는 프로젝트 코드에서 요구하는 값에 맞춰 별도로 설정합니다. 운영 비밀키, 인증 정보 및 사용자 데이터는 저장소에 커밋하지 않습니다.

## 빌드 및 정적 검사

```bash
npm run build
npm run lint
```

언어 전환, 콘텐츠와 경로 일관성, 체크리스트, 주변 탐색 및 커뮤니티 기능은 배포 환경과 설정에 따라 개별 검증이 필요합니다.
