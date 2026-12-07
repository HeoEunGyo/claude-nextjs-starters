"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { TextField } from "@/components/shared/form/text-field"
import { SubmitButton } from "@/components/shared/submit-button"
import { FieldGroup } from "@/components/ui/field"
import { signupSchema, type SignupValues } from "@/lib/validations/auth"

export function SignupForm() {
  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  })

  function onSubmit() {
    // TODO: 회원가입 API를 연결하세요. 입력값은 저장하거나 전송하지 않습니다.
    toast.info("데모 화면입니다. 실제 계정은 만들어지지 않습니다.")
  }

  return (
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
        <TextField
          control={form.control}
          name="password"
          label="비밀번호"
          type="password"
          autoComplete="new-password"
          description="8자 이상"
        />
        <TextField
          control={form.control}
          name="confirmPassword"
          label="비밀번호 확인"
          type="password"
          autoComplete="new-password"
        />
        <SubmitButton pending={form.formState.isSubmitting}>
          회원가입
        </SubmitButton>
      </FieldGroup>
    </form>
  )
}
