# find-festivals

## 프로젝트 개요

Apps-in-Toss 미니앱 (WebView 기반)

- 프레임워크: `@apps-in-toss/web-framework` (Granite)
- 플랫폼: Web (WebView)

## 디자인 시스템

**반드시 TDS(Toss Design System)를 사용해야 한다.**

- 패키지: `@toss/tds-mobile`
- UI 컴포넌트는 항상 TDS 컴포넌트를 우선 사용할 것
- TDS에 없는 컴포넌트만 직접 구현할 것
- 커스텀 스타일보다 TDS의 토큰·시스템을 활용할 것

```ts
import { Button, Typography } from '@toss/tds-mobile';
```

## 참고 문서

- TDS Web: https://tossmini-docs.toss.im/tds-mobile
- Apps-in-Toss 개발 문서: https://developers-apps-in-toss.toss.im
