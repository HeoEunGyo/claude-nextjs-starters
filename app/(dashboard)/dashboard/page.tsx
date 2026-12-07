import type { Metadata } from "next"

import { StatCards } from "@/components/features/dashboard/stat-cards"
import { UsersTable } from "@/components/features/dashboard/users-table"
import { PageHeader } from "@/components/shared/page-header"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const metadata: Metadata = { title: "대시보드" }

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="개요" description="가상 데이터로 구성한 예제입니다." />
      <StatCards />
      <Card>
        <CardHeader>
          <CardTitle>사용자</CardTitle>
        </CardHeader>
        <CardContent>
          <UsersTable />
        </CardContent>
      </Card>
    </>
  )
}
