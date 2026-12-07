"use client"

import { ThemeProvider } from "next-themes"

import { TooltipProvider } from "@/components/ui/tooltip"

// React 19는 클라이언트에서 렌더되는 <script>에 경고를 띄웁니다.
// 서버에서만 실행 가능한 스크립트로 내보내고, 클라이언트에서는 데이터 블록으로 취급합니다.
const themeScriptProps =
  typeof window === "undefined"
    ? undefined
    : ({ type: "application/json" } as const)

// 전역 Provider는 이곳에 추가합니다.
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      scriptProps={themeScriptProps}
    >
      <TooltipProvider>{children}</TooltipProvider>
    </ThemeProvider>
  )
}
