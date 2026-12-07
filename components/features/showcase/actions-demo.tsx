"use client"

import { ChevronDownIcon, PlusIcon } from "lucide-react"

import { ShowcaseSection } from "@/components/features/showcase/showcase-section"
import { CopyButton } from "@/components/shared/copy-button"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function ActionsDemo() {
  return (
    <ShowcaseSection title="액션" description="버튼, 드롭다운, 테마, 복사">
      <div className="flex flex-wrap gap-2">
        <Button>기본</Button>
        <Button variant="secondary">보조</Button>
        <Button variant="outline">외곽선</Button>
        <Button variant="ghost">고스트</Button>
        <Button variant="destructive">삭제</Button>
        <Button variant="link">링크</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm">작게</Button>
        <Button size="lg">크게</Button>
        <Button size="icon" aria-label="추가">
          <PlusIcon />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            메뉴
            <ChevronDownIcon data-icon="inline-end" />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>수정</DropdownMenuItem>
            <DropdownMenuItem>복제</DropdownMenuItem>
            <DropdownMenuItem variant="destructive">삭제</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <ThemeToggle />
        <CopyButton value="복사한 텍스트" />
      </div>
    </ShowcaseSection>
  )
}
