import { z } from "zod"

export const languageOptions = [
  { value: "ko", label: "한국어" },
  { value: "en", label: "English" },
]

export const densityOptions = [
  { value: "comfortable", label: "여유롭게" },
  { value: "compact", label: "촘촘하게" },
]

export const settingsSchema = z.object({
  displayName: z.string().trim().min(2, "표시 이름은 2자 이상 입력하세요."),
  language: z.enum(["ko", "en"]),
  density: z.enum(["comfortable", "compact"]),
  emailNotifications: z.boolean(),
})

export type SettingsValues = z.infer<typeof settingsSchema>

export const defaultSettings: SettingsValues = {
  displayName: "사용자",
  language: "ko",
  density: "comfortable",
  emailNotifications: true,
}
