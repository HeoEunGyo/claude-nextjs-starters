import { z } from "zod"

export const contactCategories = [
  { value: "general", label: "일반 문의" },
  { value: "bug", label: "오류 제보" },
  { value: "feature", label: "기능 제안" },
]

export const contactSchema = z.object({
  name: z.string().trim().min(2, "이름은 2자 이상 입력하세요."),
  email: z.email("올바른 이메일 주소를 입력하세요."),
  category: z.enum(["general", "bug", "feature"], "문의 유형을 선택하세요."),
  message: z
    .string()
    .trim()
    .min(10, "내용은 10자 이상 입력하세요.")
    .max(500, "내용은 500자를 넘을 수 없습니다."),
  agree: z.boolean().refine((value) => value, "개인정보 수집에 동의해 주세요."),
})

export type ContactValues = z.infer<typeof contactSchema>
