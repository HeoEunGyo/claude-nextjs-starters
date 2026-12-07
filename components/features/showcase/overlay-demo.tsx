"use client"

import { toast } from "sonner"

import { ShowcaseSection } from "@/components/features/showcase/showcase-section"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function OverlayDemo() {
  return (
    <ShowcaseSection
      title="오버레이"
      description="Dialog, AlertDialog, Sheet, Tooltip"
    >
      <div className="flex flex-wrap gap-2">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>
            대화상자
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>대화상자</DialogTitle>
              <DialogDescription>
                추가 정보나 입력을 받을 때 사용합니다.
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
        <ConfirmDialog
          trigger={<Button variant="outline">확인 대화상자</Button>}
          title="정말 삭제할까요?"
          description="삭제한 항목은 복구할 수 없습니다."
          confirmLabel="삭제"
          onConfirm={() => toast.success("삭제했습니다. (데모)")}
        />
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>
            시트
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>시트</SheetTitle>
              <SheetDescription>화면 옆에서 열리는 패널입니다.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" />}>
            툴팁
          </TooltipTrigger>
          <TooltipContent>짧은 설명을 보여줍니다.</TooltipContent>
        </Tooltip>
      </div>
    </ShowcaseSection>
  )
}
