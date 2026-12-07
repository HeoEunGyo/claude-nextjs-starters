import type { Metadata } from "next"

import { AuthCard } from "@/components/features/auth/auth-card"
import { SignupForm } from "@/components/features/auth/signup-form"

export const metadata: Metadata = { title: "회원가입" }

export default function SignupPage() {
  return (
    <AuthCard
      title="회원가입"
      description="계정 정보를 입력하세요."
      footerText="이미 계정이 있으신가요?"
      footerLink={{ href: "/login", label: "로그인" }}
    >
      <SignupForm />
    </AuthCard>
  )
}
