import { Features } from "@/components/sections/features"
import { GettingStarted } from "@/components/sections/getting-started"
import { Hero } from "@/components/sections/hero"
import { TechStack } from "@/components/sections/tech-stack"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <TechStack />
      <GettingStarted />
    </>
  )
}
