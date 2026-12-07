"use client"

import { Suspense } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { Logo } from "@/components/shared/logo"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { dashboardNav } from "@/config/nav"

function SidebarNav({ pathname }: { pathname?: string }) {
  const { setOpenMobile } = useSidebar()

  return (
    <SidebarMenu>
      {dashboardNav.map(({ href, title, icon: Icon }) => (
        <SidebarMenuItem key={href}>
          <SidebarMenuButton
            isActive={pathname === href}
            tooltip={title}
            render={
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                // 모바일에서는 이동 후 사이드바를 닫습니다.
                onClick={() => setOpenMobile(false)}
              />
            }
          >
            <Icon />
            <span>{title}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  )
}

function ActiveSidebarNav() {
  return <SidebarNav pathname={usePathname()} />
}

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <Logo className="h-8 px-1.5 group-data-[collapsible=icon]:[&>span]:hidden" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>메뉴</SidebarGroupLabel>
          <SidebarGroupContent>
            <Suspense fallback={<SidebarNav />}>
              <ActiveSidebarNav />
            </Suspense>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
