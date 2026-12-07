import Link from "next/link"
import { RocketIcon } from "lucide-react"
import { cn } from "cn"

import { siteConfig } from "@/config/site"

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2 font-semibold", className)}
    >
      <RocketIcon className="size-5" aria-hidden />
      <span>{siteConfig.name}</span>
    </Link>
  )
}
