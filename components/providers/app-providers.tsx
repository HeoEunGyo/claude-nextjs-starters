"use client"

import { ThemeProvider } from "next-themes"

import { TooltipProvider } from "@/components/ui/tooltip"

// React 19는 클라이언트에서 렌더되는 <script>에 경고를 띄웁니다.
// 서버에서만 실행 가능한 스크립트로 내보내고, 클라이언트에서는 데이터 블록으로 취급합니다.
// 주의: 서버와 클라이언트가 서로 다른 props를 렌더하며, app/layout.tsx의 <html>에 있는
// suppressHydrationWarning은 <html> 한 단계에만 적용되어 이 script의 불일치는 억제하지 못합니다.
// next-themes(현재 ^0.4.6)나 React를 올릴 때는 hydration 경고와 테마 깜빡임(FOUC)을
// 다시 확인하고, 업스트림에서 해결됐다면 이 우회책을 제거하세요.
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
