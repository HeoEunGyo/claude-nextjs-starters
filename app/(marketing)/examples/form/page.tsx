import type { Metadata } from "next"

import { ContactForm } from "@/components/features/contact/contact-form"
import { Container } from "@/components/layout/container"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = { title: "예제 폼" }

export default function FormExamplePage() {
  return (
    <Container className="max-w-xl space-y-8 py-10">
      <PageHeader
        title="문의하기"
        description="react-hook-form + zod 검증 예제입니다. 실제로 전송되지 않습니다."
      />
      <Card>
        <CardContent>
          <ContactForm />
        </CardContent>
      </Card>
    </Container>
  )
}
