"use client"

import { ShowcaseSection } from "@/components/features/showcase/showcase-section"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

const fruits = [
  { value: "apple", label: "사과" },
  { value: "banana", label: "바나나" },
]

export function FormsDemo() {
  return (
    <ShowcaseSection
      title="입력"
      description="Input, Textarea, Select, Checkbox, Radio, Switch"
    >
      <div className="grid gap-2">
        <Label htmlFor="demo-input">이름</Label>
        <Input id="demo-input" placeholder="홍길동" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="demo-textarea">메모</Label>
        <Textarea id="demo-textarea" placeholder="내용을 입력하세요" />
      </div>
      <Select items={fruits} defaultValue="apple">
        <SelectTrigger className="w-40" aria-label="과일 선택">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {fruits.map((fruit) => (
            <SelectItem key={fruit.value} value={fruit.value}>
              {fruit.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Label>
        <Checkbox defaultChecked /> 체크박스
      </Label>
      <RadioGroup defaultValue="a" aria-label="옵션">
        <Label>
          <RadioGroupItem value="a" /> 옵션 A
        </Label>
        <Label>
          <RadioGroupItem value="b" /> 옵션 B
        </Label>
      </RadioGroup>
      <Label>
        <Switch defaultChecked /> 알림 받기
      </Label>
    </ShowcaseSection>
  )
}
