import Link from "next/link"

import { Container } from "@/components/layout/container"
import { MainNav } from "@/components/layout/main-nav"
import { MobileNav } from "@/components/layout/mobile-nav"
import { Logo } from "@/components/shared/logo"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { buttonVariants } from "@/components/ui/button"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <Container className="flex h-14 items-center gap-4">
        <MobileNav />
        <Logo />
        <MainNav />
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Link href="/login" className={buttonVariants({ size: "sm" })}>
            로그인
          </Link>
        </div>
      </Container>
    </header>
  )
}
