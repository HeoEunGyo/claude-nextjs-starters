import type { Metadata } from "next"

import { AuthCard } from "@/components/features/auth/auth-card"
import { LoginForm } from "@/components/features/auth/login-form"

export const metadata: Metadata = { title: "로그인" }

export default function LoginPage() {
  return (
    <AuthCard
      title="로그인"
      description="이메일과 비밀번호를 입력하세요."
      footerText="계정이 없으신가요?"
      footerLink={{ href: "/signup", label: "회원가입" }}
    >
      <LoginForm />
    </AuthCard>
  )
}
