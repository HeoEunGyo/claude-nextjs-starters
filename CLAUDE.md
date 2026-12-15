# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 명령

```bash
npm run dev                          # 개발 서버 (http://localhost:3000)
npm run build                        # 프로덕션 빌드 (env 검증, 프리렌더 오류 확인)
npm run lint                         # ESLint 전체 검사
npx eslint path/to/file.tsx          # 파일 하나만 검사
npx next typegen && npx tsc --noEmit # 타입 검사 (LayoutProps 등 라우트 타입을 먼저 생성)
npx shadcn@latest add <이름>         # shadcn 컴포넌트 추가
```

테스트 러너는 없습니다. 변경은 lint, 타입 검사, 빌드로 확인하고, 화면 동작은 `.mcp.json`의 Playwright MCP로 확인합니다.

### 자동 포맷

`.claude/settings.json`의 PostToolUse 훅이 Edit/Write 후 해당 파일에 prettier → `eslint --fix`를 자동 실행합니다(`.claude/hooks/format-and-lint.mjs`). 자동으로 고칠 수 없는 오류가 남으면 훅이 그 내용을 전달하므로 수정합니다. 스타일은 `.prettierrc` 기준입니다(세미콜론 없음, 큰따옴표, 2칸 들여쓰기, 80자). 직접 포맷을 맞추지 않아도 됩니다.

`.claude/`에는 `code-reviewer` 에이전트(코드 변경 후 리뷰)와 `/git:commit` 명령(한국어 컨벤셔널 커밋)도 있습니다.

## 구조

Next.js 16(App Router) 한국어 스타터킷입니다. import 별칭 `@/*`는 저장소 루트를 가리킵니다(`src/` 없음).

### 컴포넌트 계층

아래 계층만 import하고, 위 계층은 import하지 않습니다.

| 계층 | 위치 |
|---|---|
| L0 기반 | `config/`, `lib/`, `hooks/`, `env.ts`, `app/globals.css` |
| L1 원자 UI | `components/ui/` (shadcn CLI가 생성) |
| L2 공통 조합 | `components/shared/` |
| L3 레이아웃 | `components/layout/` |
| L4 섹션/기능 | `components/sections/`(랜딩), `components/features/<도메인>/` |
| L5 페이지 | `app/` (라우팅과 조립만) |

### 라우트와 레이아웃

- `app/layout.tsx`: 폰트, 메타데이터, `Toaster`, `AppProviders`. 전역 Provider는 `components/providers/app-providers.tsx`에 추가합니다.
- `app/(marketing)`: 헤더/푸터. `app/(auth)`: 중앙 카드. `app/(dashboard)/dashboard`: 사이드바.
- 메뉴는 `config/nav.ts` 한 곳에서 헤더·모바일 메뉴(`mainNav`)와 사이드바·브레드크럼(`dashboardNav`)에 공급됩니다.
- `app/sitemap.ts`의 경로 목록은 하드코딩입니다. 공개 페이지를 추가하면 함께 수정합니다(로그인·회원가입·대시보드는 noindex라 제외).

로그인·회원가입·문의 폼은 UI와 검증만 있는 데모이고, 대시보드에는 접근 제어가 없습니다. 대시보드 데이터는 `components/features/dashboard/data.ts`의 목업이며, 설정 폼(`features/settings/settings-form.tsx`)은 서버가 아니라 `useLocalStorage`(usehooks-ts)에 저장합니다.

### 폼

zod 스키마(`lib/validations/`) → `useForm` + `zodResolver` → `components/shared/form/text-field.tsx`의 `TextField` → `SubmitButton`. Select, Checkbox처럼 텍스트가 아닌 입력은 `Controller` + `ui/field`로 직접 조합합니다(`features/contact/contact-form.tsx` 참고). `<form>`에는 `method="post"`를 지정해, 스크립트 로드 전에 제출해도 입력값이 URL에 노출되지 않게 합니다.

### 환경변수

`env.ts`(`@t3-oss/env-nextjs`)에 스키마를 선언하고 `.env.example`에도 적습니다. 코드에서는 `process.env` 대신 `env`를 import합니다. `next.config.ts`가 `./env`를 import하므로 빌드 시점에 검증됩니다.

## 라이브러리와 프레임워크 주의사항

### Next.js (`cacheComponents`, `partialPrefetching` 활성화)

- Next.js API를 쓰기 전에 `node_modules/next/dist/docs/`의 해당 문서를 먼저 확인합니다(`AGENTS.md` 참고).
- 렌더 중에 `new Date()`, `Math.random()`을 바로 호출하면 빌드가 실패할 수 있습니다. `"use cache"`(`layout/site-footer.tsx` 참고) 또는 `<Suspense>`를 사용합니다. `SidebarMenuSkeleton`은 `Math.random()`을 사용합니다.
- `usePathname`, `useSearchParams`를 쓰는 컴포넌트는 `<Suspense>`로 감쌉니다(`shared/nav-link.tsx` 참고).
- `error.tsx`는 `reset`이 아니라 `retry`를 받습니다.
- Tailwind는 PostCSS가 아니라 `next.config.ts`의 Turbopack 로더(`@tailwindcss/turbopack`)로 처리합니다. `tailwind.config` 파일은 없고 디자인 토큰은 `app/globals.css`에 있습니다.

### UI

- shadcn은 Radix가 아니라 **Base UI** 기반입니다(`base-nova` 스타일). `asChild` 대신 `render` prop을 사용합니다: `<DialogTrigger render={<Button variant="outline" />}>`.
- 링크를 버튼처럼 보이게 할 때는 `<Link className={buttonVariants()}>`를 사용합니다.
- 데이터 테이블은 **TanStack Table v9**입니다. v8의 `useReactTable`이 아니라 `useTable` + `tableFeatures`로 사용할 기능을 등록합니다(`features/dashboard/users-columns.tsx` 참고).
- `cn`은 `cn` 패키지에서 옵니다(`lib/utils.ts`는 재export). 날짜·숫자 표시는 `lib/format.ts`를 사용합니다.
- 공통 기능은 직접 구현하기 전에 설치된 라이브러리(`usehooks-ts`, `date-fns`, `sonner`, `next-themes` 등)를 먼저 확인합니다.
