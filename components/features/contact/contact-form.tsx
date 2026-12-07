"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"

import { TextField } from "@/components/shared/form/text-field"
import { SubmitButton } from "@/components/shared/submit-button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  contactCategories,
  contactSchema,
  type ContactValues,
} from "@/lib/validations/contact"

export function ContactForm() {
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      category: "general",
      message: "",
      agree: false,
    },
  })

  async function onSubmit(values: ContactValues) {
    // TODO: Server Action 또는 API 호출로 교체하세요.
    await new Promise((resolve) => setTimeout(resolve, 800))
    toast.success(`${values.name}님, 문의가 접수되었습니다. (데모)`)
    form.reset()
  }

  return (
    // method="post": 스크립트 로드 전에 제출해도 입력값이 URL에 노출되지 않습니다.
    <form method="post" onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <TextField
          control={form.control}
          name="name"
          label="이름"
          autoComplete="name"
        />
        <TextField
          control={form.control}
          name="email"
          label="이메일"
          type="email"
          autoComplete="email"
        />
        <Controller
          control={form.control}
          name="category"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="contact-category">문의 유형</FieldLabel>
              <Select
                items={contactCategories}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger
                  id="contact-category"
                  ref={field.ref}
                  onBlur={field.onBlur}
                  aria-invalid={fieldState.invalid}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {contactCategories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <TextField
          control={form.control}
          name="message"
          label="내용"
          description="10자 이상 500자 이하"
          multiline
        />
        <Controller
          control={form.control}
          name="agree"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <Label>
                <Checkbox
                  inputRef={field.ref}
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  onBlur={field.onBlur}
                  aria-invalid={fieldState.invalid}
                />
                개인정보 수집 및 이용에 동의합니다.
              </Label>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <SubmitButton pending={form.formState.isSubmitting}>
          보내기
        </SubmitButton>
      </FieldGroup>
    </form>
  )
}
