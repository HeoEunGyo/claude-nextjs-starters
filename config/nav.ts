import {
  LayoutDashboardIcon,
  SettingsIcon,
  type LucideIcon,
} from "lucide-react"

export type NavItem = {
  title: string
  href: string
}

export type SidebarItem = NavItem & {
  icon: LucideIcon
}

// 헤더와 모바일 메뉴에서 사용
export const mainNav: NavItem[] = [
  { title: "홈", href: "/" },
  { title: "컴포넌트", href: "/components" },
  { title: "예제 폼", href: "/examples/form" },
  { title: "대시보드", href: "/dashboard" },
]

// 대시보드 사이드바와 브레드크럼에서 사용
export const dashboardNav: SidebarItem[] = [
  { title: "개요", href: "/dashboard", icon: LayoutDashboardIcon },
  { title: "설정", href: "/dashboard/settings", icon: SettingsIcon },
]
