import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Container } from "@/components/layout/container"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { siteConfig } from "@/config/site"

export function Hero() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="flex flex-col items-center gap-6 text-center">
        <Badge variant="secondary">Next.js 16 · App Router</Badge>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight break-keep sm:text-6xl">
          설정은 건너뛰고 바로 만들기 시작하세요
        </h1>
        <p className="max-w-xl text-lg break-keep text-muted-foreground">
          {siteConfig.description}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/components" className={buttonVariants({ size: "lg" })}>
            컴포넌트 둘러보기
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
          <Link
            href="/dashboard"
            className={buttonVariants({ size: "lg", variant: "outline" })}
          >
            대시보드 예제
          </Link>
        </div>
      </Container>
    </section>
  )
}
