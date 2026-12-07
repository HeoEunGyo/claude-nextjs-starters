"use client"

import { Suspense } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "cn"

type NavLinkProps = Omit<React.ComponentProps<typeof Link>, "href"> & {
  href: string
}

const baseClassName =
  "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"

function ActiveLink({ href, className, ...props }: NavLinkProps) {
  const pathname = usePathname()

  return (
    <Link
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      className={cn(baseClassName, className)}
      {...props}
    />
  )
}

// 현재 경로를 강조하는 링크. 동적 라우트에서도 프리렌더되도록 Suspense로 감쌉니다.
export function NavLink(props: NavLinkProps) {
  const { className, ...rest } = props

  return (
    <Suspense
      fallback={<Link className={cn(baseClassName, className)} {...rest} />}
    >
      <ActiveLink {...props} />
    </Suspense>
  )
}
