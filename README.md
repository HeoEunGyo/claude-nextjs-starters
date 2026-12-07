# Next Starter

Next.js 16(App Router), TypeScript, Tailwind CSS v4, shadcn/ui(Base UI), lucide-react 기반 웹 스타터킷입니다.

## 시작하기

```bash
npm install
cp .env.example .env.local   # 선택 사항
npm run dev
```

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 (http://localhost:3000) |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드 결과 실행 |
| `npm run lint` | 린트 검사 |

## 폴더 구조와 컴포넌트 계층

의존은 표의 위쪽 계층 방향으로만 합니다. 예를 들어 `shared`는 `ui`를 import할 수 있지만 `layout`은 import하지 않습니다.

| 계층 | 위치 | 내용 |
|---|---|---|
| L0 기반 | `config/`, `lib/`, `hooks/`, `env.ts`, `app/globals.css` | 설정, 유틸, 검증 스키마, 디자인 토큰 |
| L1 원자 UI | `components/ui/` | shadcn/ui (CLI로 추가) |
| L2 공통 조합 | `components/shared/` | 여러 화면에서 쓰는 조합 컴포넌트 |
| L3 레이아웃 | `components/layout/` | 헤더, 푸터, 사이드바 등 |
| L4 섹션/기능 | `components/sections/`, `components/features/` | 랜딩 섹션, 도메인 기능 |
| L5 페이지 | `app/` | 라우팅과 조립 |

전역 Provider는 `components/providers/app-providers.tsx`에 있습니다.

## 레이아웃과 페이지

| 레이아웃 | 라우트 그룹 | 경로 |
|---|---|---|
| 기본 (헤더/푸터) | `app/(marketing)` | `/`, `/components`, `/examples/form` |
| 인증 (중앙 카드) | `app/(auth)` | `/login`, `/signup` |
| 대시보드 (사이드바) | `app/(dashboard)` | `/dashboard`, `/dashboard/settings` |

로그인·회원가입·문의 폼은 **UI와 입력 검증만 있는 데모**입니다. 대시보드에는 접근 제어가 없으므로 실제 서비스에서는 인증을 연결해야 합니다.

## 설치된 shadcn 컴포넌트 (우선순위)

- **P0** button, input, textarea, label, field, card, separator, sheet, dropdown-menu, sonner, skeleton, spinner
- **P1** badge, avatar, alert, dialog, alert-dialog, tooltip, tabs, accordion, checkbox, radio-group, switch, select, empty
- **P2** sidebar, breadcrumb, table, pagination

추가: `npx shadcn@latest add <이름>`

## 라이브러리

| 용도 | 라이브러리 |
|---|---|
| 다크 모드 | next-themes |
| 토스트 | sonner |
| 폼, 검증 | react-hook-form, zod, @hookform/resolvers |
| 데이터 테이블 | @tanstack/react-table (v9) |
| 날짜 | date-fns |
| 훅 (미디어 쿼리, localStorage, 클립보드) | usehooks-ts |
| 환경변수 검증 | @t3-oss/env-nextjs |

공통 기능은 직접 구현하기 전에 위 라이브러리를 먼저 확인하세요. 필요해지면 추가할 만한 것: es-toolkit(범용 유틸), @tanstack/react-query(클라이언트 데이터 패칭), zustand(전역 상태), nuqs(URL 상태), motion(애니메이션).

## 자주 하는 작업

- 사이트 이름·설명: `config/site.ts`
- 메뉴: `config/nav.ts`
- 색상·반경: `app/globals.css`
- 환경변수 추가: `env.ts`에 스키마를 선언하고 `.env.example`에도 적기

## 주의사항 (Next.js 16, `cacheComponents`)

- 렌더 중에 `new Date()`, `Math.random()`을 바로 호출하면 빌드가 실패할 수 있습니다. `"use cache"` 또는 `<Suspense>`를 사용하세요. `SidebarMenuSkeleton`은 `Math.random()`을 사용합니다.
- `usePathname`, `useSearchParams`를 쓰는 컴포넌트는 `<Suspense>`로 감싸세요.
- `error.tsx`는 `reset`이 아니라 `retry`를 받습니다.
- 사이드바 접힘 상태는 새로고침하면 초기화됩니다.
- 링크를 버튼처럼 보이게 할 때는 `<Link className={buttonVariants()}>`를 사용하세요.
