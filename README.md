# 1AI Homepage

1AI의 공식 회사 홈페이지입니다. AI 전환을 도구 도입이 아닌 운영 모델 재설계로 설명하는 한국어 중심의 단일 페이지로 구성되어 있습니다.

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

## 품질 확인

```bash
npm run lint
npm run build
```

두 명령이 모두 성공해야 배포 가능한 상태로 간주합니다. 프로덕션 빌드는 홈페이지와 함께 `/robots.txt`, `/sitemap.xml`을 정적으로 생성합니다.

## 배포

Next.js App Router 애플리케이션으로, Node.js 기반 Next.js 호스팅 환경에 배포할 수 있습니다. 프로덕션 도메인은 `https://1ailab.com`으로 메타데이터와 검색 엔진 파일에 설정되어 있습니다. 배포 전 실제 도메인의 DNS, HTTPS, 캐시 정책과 `hello@1ailab.com` 메일 수신 상태를 확인하세요.
