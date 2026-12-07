"use client"

import { InboxIcon, InfoIcon } from "lucide-react"
import { toast } from "sonner"

import { ShowcaseSection } from "@/components/features/showcase/showcase-section"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"

export function FeedbackDemo() {
  return (
    <ShowcaseSection
      title="피드백"
      description="Toast, Alert, Skeleton, Spinner, Empty"
    >
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => toast.success("저장했습니다.")}>
          성공 토스트
        </Button>
        <Button variant="outline" onClick={() => toast.error("실패했습니다.")}>
          오류 토스트
        </Button>
      </div>
      <Alert>
        <InfoIcon />
        <AlertTitle>안내</AlertTitle>
        <AlertDescription>중요한 정보를 전달할 때 사용합니다.</AlertDescription>
      </Alert>
      <div className="flex items-center gap-3">
        <Spinner />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <InboxIcon />
          </EmptyMedia>
          <EmptyTitle>데이터가 없습니다</EmptyTitle>
          <EmptyDescription>새 항목을 추가해 보세요.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </ShowcaseSection>
  )
}
