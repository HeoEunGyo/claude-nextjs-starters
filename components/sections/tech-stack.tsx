import { Container } from "@/components/layout/container"
import { Badge } from "@/components/ui/badge"

const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "shadcn/ui",
  "Base UI",
  "lucide-react",
  "next-themes",
  "react-hook-form",
  "zod",
  "TanStack Table",
  "date-fns",
  "usehooks-ts",
  "sonner",
]

export function TechStack() {
  return (
    <section className="border-t py-16">
      <Container className="space-y-6 text-center">
        <h2 className="text-2xl font-bold">기술 스택</h2>
        <ul className="flex flex-wrap justify-center gap-2">
          {stack.map((name) => (
            <li key={name}>
              <Badge variant="outline">{name}</Badge>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
