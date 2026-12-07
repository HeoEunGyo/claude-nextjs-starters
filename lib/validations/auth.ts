import { z } from "zod"

export const loginSchema = z.object({
  email: z.email("올바른 이메일 주소를 입력하세요."),
  password: z.string().min(8, "비밀번호는 8자 이상이어야 합니다."),
  remember: z.boolean(),
})

export const signupSchema = z
  .object({
    name: z.string().trim().min(2, "이름은 2자 이상 입력하세요."),
    email: z.email("올바른 이메일 주소를 입력하세요."),
    password: z.string().min(8, "비밀번호는 8자 이상이어야 합니다."),
    confirmPassword: z.string().min(1, "비밀번호를 한 번 더 입력하세요."),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "비밀번호가 일치하지 않습니다.",
    path: ["confirmPassword"],
  })

export type LoginValues = z.infer<typeof loginSchema>
export type SignupValues = z.infer<typeof signupSchema>
