"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"

import { TextField } from "@/components/shared/form/text-field"
import { SubmitButton } from "@/components/shared/submit-button"
import { Checkbox } from "@/components/ui/checkbox"
import { FieldGroup } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { loginSchema, type LoginValues } from "@/lib/validations/auth"

export function LoginForm() {
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: false },
  })

  function onSubmit() {
    // TODO: 인증 라이브러리(Auth.js 등)를 연결하세요. 입력값은 저장하거나 전송하지 않습니다.
    toast.info("데모 화면입니다. 실제 인증은 연결되어 있지 않습니다.")
  }

  return (
    <form method="post" onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <TextField
          control={form.control}
          name="email"
          label="이메일"
          type="email"
          autoComplete="email"
        />
        <TextField
          control={form.control}
          name="password"
          label="비밀번호"
          type="password"
          autoComplete="current-password"
        />
        <Controller
          control={form.control}
          name="remember"
          render={({ field }) => (
            <Label>
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
              />
              로그인 상태 유지
            </Label>
          )}
        />
        <SubmitButton pending={form.formState.isSubmitting}>
          로그인
        </SubmitButton>
      </FieldGroup>
    </form>
  )
}
