"use client"

import { ShowcaseSection } from "@/components/features/showcase/showcase-section"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { formatNumber } from "@/lib/format"

export function DataDisplayDemo() {
  return (
    <ShowcaseSection
      title="데이터 표시"
      description="Avatar, Badge, Tabs, Accordion, Table"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Avatar>
          <AvatarFallback>NS</AvatarFallback>
        </Avatar>
        <Badge>기본</Badge>
        <Badge variant="secondary">보조</Badge>
        <Badge variant="outline">외곽선</Badge>
        <Badge variant="destructive">경고</Badge>
      </div>
      <Separator />
      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">계정</TabsTrigger>
          <TabsTrigger value="security">보안</TabsTrigger>
        </TabsList>
        <TabsContent value="account">계정 정보 영역입니다.</TabsContent>
        <TabsContent value="security">보안 설정 영역입니다.</TabsContent>
      </Tabs>
      <Accordion>
        <AccordionItem value="q1">
          <AccordionTrigger>컴포넌트는 어떻게 추가하나요?</AccordionTrigger>
          <AccordionContent>
            npx shadcn@latest add 명령으로 추가합니다.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="q2">
          <AccordionTrigger>수정해도 되나요?</AccordionTrigger>
          <AccordionContent>
            components/ui의 코드는 프로젝트 소유이므로 수정할 수 있습니다.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>상품</TableHead>
            <TableHead className="text-right">가격</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>베이직</TableCell>
            <TableCell className="text-right">{formatNumber(9900)}원</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>프로</TableCell>
            <TableCell className="text-right">{formatNumber(29000)}원</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </ShowcaseSection>
  )
}
