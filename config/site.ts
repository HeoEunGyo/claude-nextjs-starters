import { env } from "@/env"

// 사이트 전역 설정
export const siteConfig = {
  name: "Next Starter",
  description:
    "Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui 기반의 모던 웹 스타터킷",
  url: env.NEXT_PUBLIC_SITE_URL,
  links: {
    github: "https://github.com",
  },
}
