import type { Metadata } from "next"

import { AppSidebar } from "@/components/layout/app-sidebar"
import { DashboardHeader } from "@/components/layout/dashboard-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

// robots.txt만으로는 색인 차단이 보장되지 않으므로 메타 태그로도 막습니다.
export const metadata: Metadata = { robots: { index: false } }

// 대시보드 레이아웃: 접을 수 있는 사이드바 + 상단 바 (단축키 Ctrl/⌘ + B)
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="min-w-0">
        <DashboardHeader />
        <div className="flex-1 space-y-6 p-4 sm:p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
