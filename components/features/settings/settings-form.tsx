"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useMemo } from "react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import { useLocalStorage } from "usehooks-ts"

import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { TextField } from "@/components/shared/form/text-field"
import { SubmitButton } from "@/components/shared/submit-button"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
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
import {
  defaultSettings,
  densityOptions,
  languageOptions,
  settingsSchema,
  type SettingsValues,
} from "@/lib/validations/settings"

const STORAGE_KEY = "next-starter:settings"

export function SettingsForm() {
  const [stored, setStored, removeStored] = useLocalStorage<SettingsValues>(
    STORAGE_KEY,
    defaultSettings,
    // 서버 렌더와 첫 렌더를 일치시킨 뒤 저장값을 불러옵니다.
    { initializeWithValue: false }
  )

  // 저장 형식이 바뀌었거나 손상된 값은 기본값으로 대체합니다.
  // stored가 바뀔 때만 새 객체를 만들어 values 비교가 불필요하게 일어나지 않게 합니다.
  const storedValues = useMemo(() => {
    const parsed = settingsSchema.safeParse(stored)
    return parsed.success ? parsed.data : defaultSettings
  }, [stored])

  const form = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: defaultSettings,
    // 저장값이 바뀌면 react-hook-form이 폼을 다시 채웁니다.
    values: storedValues,
    // 다른 탭에서 저장값이 바뀌어도 사용자가 편집 중인 필드는 덮어쓰지 않습니다.
    resetOptions: { keepDirtyValues: true },
  })

  function onSubmit(values: SettingsValues) {
    setStored(values)
    toast.success("설정을 이 브라우저에 저장했습니다.")
  }

  function handleReset() {
    removeStored()
    form.reset(defaultSettings)
    toast.success("기본값으로 되돌렸습니다.")
  }

  return (
    <form method="post" onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <TextField control={form.control} name="displayName" label="표시 이름" />
        <Controller
          control={form.control}
          name="language"
          render={({ field }) => (
            <Field>
              <FieldLabel htmlFor="settings-language">언어</FieldLabel>
              <Select
                items={languageOptions}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger id="settings-language">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languageOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="density"
          render={({ field }) => (
            <FieldSet>
              <FieldLegend variant="label">화면 밀도</FieldLegend>
              <RadioGroup value={field.value} onValueChange={field.onChange}>
                {densityOptions.map((option) => (
                  <Label key={option.value}>
                    <RadioGroupItem value={option.value} />
                    {option.label}
                  </Label>
                ))}
              </RadioGroup>
            </FieldSet>
          )}
        />
        <Controller
          control={form.control}
          name="emailNotifications"
          render={({ field }) => (
            <Label>
              <Switch
                checked={field.value}
                onCheckedChange={field.onChange}
              />
              이메일 알림 받기
            </Label>
          )}
        />
        <div className="flex gap-2">
          <SubmitButton>저장</SubmitButton>
          <ConfirmDialog
            trigger={
              <Button type="button" variant="outline">
                초기화
              </Button>
            }
            title="설정을 초기화할까요?"
            description="이 브라우저에 저장된 설정이 삭제됩니다."
            confirmLabel="초기화"
            onConfirm={handleReset}
          />
        </div>
      </FieldGroup>
    </form>
  )
}
