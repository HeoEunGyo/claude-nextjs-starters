import { Container } from "@/components/layout/container"
import { siteConfig } from "@/config/site"

// cacheComponents 환경에서는 현재 시간을 캐시 범위 안에서 읽어야 합니다.
async function getCurrentYear() {
  "use cache"
  return new Date().getFullYear()
}

export async function SiteFooter() {
  const year = await getCurrentYear()

  return (
    <footer className="border-t">
      <Container className="flex flex-col items-center justify-between gap-2 py-6 text-sm text-muted-foreground sm:flex-row">
        <p>
          © {year} {siteConfig.name}
        </p>
        <a
          href={siteConfig.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground"
        >
          GitHub
        </a>
      </Container>
    </footer>
  )
}
