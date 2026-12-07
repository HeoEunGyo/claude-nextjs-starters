import {
  FormInputIcon,
  LayoutTemplateIcon,
  MoonIcon,
  PuzzleIcon,
  ShieldCheckIcon,
  TableIcon,
} from "lucide-react"

import { Container } from "@/components/layout/container"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = [
  {
    icon: LayoutTemplateIcon,
    title: "3가지 레이아웃",
    description: "기본, 인증, 대시보드 레이아웃을 라우트 그룹으로 분리했습니다.",
  },
  {
    icon: PuzzleIcon,
    title: "계층형 컴포넌트",
    description: "ui → shared → layout → features 순서의 단방향 의존 구조입니다.",
  },
  {
    icon: MoonIcon,
    title: "다크 모드",
    description: "next-themes로 라이트, 다크, 시스템 테마를 지원합니다.",
  },
  {
    icon: FormInputIcon,
    title: "타입 안전 폼",
    description: "react-hook-form과 zod로 검증 규칙과 타입을 한 번에 정의합니다.",
  },
  {
    icon: TableIcon,
    title: "데이터 테이블",
    description: "TanStack Table로 검색, 정렬, 페이지네이션을 구성했습니다.",
  },
  {
    icon: ShieldCheckIcon,
    title: "환경변수 검증",
    description: "t3-env로 잘못된 설정을 빌드 시점에 발견합니다.",
  },
]

export function Features() {
  return (
    <section className="border-t py-16">
      <Container className="space-y-8">
        <h2 className="text-center text-2xl font-bold">포함된 기능</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title}>
              <CardHeader>
                <Icon className="mb-2 size-5" aria-hidden />
                <CardTitle>{title}</CardTitle>
                <CardDescription className="break-keep">
                  {description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}
