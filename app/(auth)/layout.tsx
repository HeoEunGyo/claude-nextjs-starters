import type { Metadata } from "next"

import { Logo } from "@/components/shared/logo"
import { ThemeToggle } from "@/components/shared/theme-toggle"

// 데모 인증 페이지는 sitemap에 없으므로 검색 결과에도 노출하지 않습니다.
export const metadata: Metadata = { robots: { index: false } }

// 인증 레이아웃: 화면 중앙의 좁은 카드
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center gap-6 bg-muted/40 px-4 py-10">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <Logo className="text-lg" />
      <div className="w-full max-w-sm">{children}</div>
    </main>
  )
}
