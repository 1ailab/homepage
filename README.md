# 1AI Homepage

1AI의 공식 회사 홈페이지입니다. AI 전환을 도구 도입이 아닌 에이전트 실행 중심의 운영모델 재설계로 설명하는 한국어 중심의 단일 페이지입니다.

## v2 콘텐츠 전략

홈페이지는 비즈니스 병목에서 출발해 다음 구조를 하나의 연속된 운영 이야기로 설명합니다.

- AI Adoption에서 AI-native Operating Model까지의 성숙도와 1AI의 집중 영역
- Work System, Agent System, Capability System을 통합하는 1AI Agentic Operating Model
- 병목 발견부터 시스템 축적까지 이어지는 다섯 운영 루프
- 회사별 맥락, 스킬, 에이전트, 평가·통제와 실제 업무를 연결하는 Agent Harness
- 활동량이 아닌 비즈니스 영향, 처리·의사결정 시간, 제약 자원당 산출, 품질·예외, 통제된 자율성을 보는 측정 체계
- AX 운영 진단부터 Embedded AX Office까지 이어지는 공개 가능한 협업 방식

에이전트는 반복 가능한 업무를 실행하고, 사람은 방향·기준·예외·책임을 맡는다는 운영 원칙을 중심에 둡니다. 고객명, 로고, 성과 수치, 파트너 지위, 기간 또는 사례를 임의로 주장하지 않습니다.

## 언어

- `/`는 한국어, `/en`은 영어 페이지입니다. 두 페이지는 같은 컴포넌트(`src/app/_components/home-page.tsx`)를 사용합니다.
- 문구는 `src/app/_i18n/ko.ts`, `src/app/_i18n/en.ts`에 있습니다. 문구를 바꿀 때는 두 파일을 함께 수정합니다.
- 각 언어는 route group(`(ko)`, `(en)`)의 root layout에서 `html lang`과 hreflang 메타데이터를 따로 설정합니다.
- `src/proxy.ts`가 `/` 방문자의 브라우저 언어(`Accept-Language`)를 보고, 한국어보다 다른 언어를 우선하는 방문자를 `/en`으로 보냅니다. `/en`은 자동으로 이동시키지 않습니다.
- 헤더의 EN/KO 전환과 푸터 링크는 `?lang=en`/`?lang=ko`를 붙여 이동하고, 이 선택을 `site-lang` 쿠키(1년)에 저장합니다. 쿠키가 있으면 브라우저 언어보다 우선합니다.
- 검색엔진과 링크 미리보기 봇은 자동 이동 없이 요청한 페이지를 그대로 받습니다. 두 언어는 hreflang(ko, en, x-default)으로 연결되어 있습니다.

## 로컬 실행

Node.js 20.9 이상과 npm을 사용합니다.

```bash
npm ci
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다.

## 브랜드 기준

- 디자인 시스템: [1AI Deep Signal](https://1ailab.github.io/1ai-design/)
- 핵심 컬러, 타이포그래피, 간격, 모션 원칙은 Deep Signal 토큰을 따릅니다.
- `public/1ai-logo.svg`, `public/1ai-logo-light.svg`, `public/favicon.svg`는 승인된 공식 자산입니다. 원본을 수정하지 않습니다.
- 페이지는 Server Component와 CSS Modules만 사용하며 별도 런타임 의존성이나 클라이언트 컴포넌트를 추가하지 않습니다.

## 품질 확인

```bash
npm run lint
npm run build
```

두 명령이 모두 성공해야 배포 가능한 상태로 간주합니다. 프로덕션 빌드는 홈페이지와 함께 `/robots.txt`, `/sitemap.xml`을 정적으로 생성합니다.

## 배포

Next.js App Router 애플리케이션으로, Node.js 기반 Next.js 호스팅 환경에 배포할 수 있습니다. 프로덕션 도메인은 `https://1ailab.com`으로 메타데이터와 검색 엔진 파일에 설정되어 있습니다. 배포 전 실제 도메인의 DNS, HTTPS, 캐시 정책과 `hi@1ailab.com` 메일 수신 상태를 확인하세요.
