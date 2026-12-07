import type { Metadata } from "next"

import { ActionsDemo } from "@/components/features/showcase/actions-demo"
import { DataDisplayDemo } from "@/components/features/showcase/data-display-demo"
import { FeedbackDemo } from "@/components/features/showcase/feedback-demo"
import { FormsDemo } from "@/components/features/showcase/forms-demo"
import { NavigationDemo } from "@/components/features/showcase/navigation-demo"
import { OverlayDemo } from "@/components/features/showcase/overlay-demo"
import { Container } from "@/components/layout/container"
import { PageHeader } from "@/components/shared/page-header"

export const metadata: Metadata = { title: "컴포넌트" }

export default function ComponentsPage() {
  return (
    <Container className="space-y-8 py-10">
      <PageHeader
        title="컴포넌트"
        description="스타터킷에 포함된 UI 컴포넌트를 분류별로 확인하세요."
      />
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <ActionsDemo />
        <FormsDemo />
        <DataDisplayDemo />
        <FeedbackDemo />
        <OverlayDemo />
        <NavigationDemo />
      </div>
    </Container>
  )
}
