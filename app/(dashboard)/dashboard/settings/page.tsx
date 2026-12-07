import type { Metadata } from "next"

import { SettingsForm } from "@/components/features/settings/settings-form"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = { title: "설정" }

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        title="설정"
        description="설정값은 브라우저 localStorage에 저장됩니다."
      />
      <Card className="max-w-xl">
        <CardContent>
          <SettingsForm />
        </CardContent>
      </Card>
    </>
  )
}
