import { Container } from "@/components/layout/container"
import { CopyButton } from "@/components/shared/copy-button"

const commands = [
  "npm install",
  "npm run dev",
  "npx shadcn@latest add [component]",
]

export function GettingStarted() {
  return (
    <section className="border-t py-16">
      <Container className="max-w-2xl space-y-6">
        <h2 className="text-center text-2xl font-bold">시작하기</h2>
        <ul className="space-y-2">
          {commands.map((command) => (
            <li
              key={command}
              className="flex items-center justify-between gap-2 rounded-lg border bg-muted/50 py-2 pr-2 pl-4"
            >
              <code className="overflow-x-auto font-mono text-sm">
                {command}
              </code>
              <CopyButton value={command} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
