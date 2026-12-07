import type { MetadataRoute } from "next"

import { siteConfig } from "@/config/site"

const routes = ["/", "/components", "/examples/form"]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
  }))
}
