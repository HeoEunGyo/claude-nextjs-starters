// 화면 확인용 가상 데이터입니다. 실제 API 응답으로 교체하세요.
export type User = {
  id: string
  name: string
  email: string
  role: "관리자" | "편집자" | "멤버"
  active: boolean
  joinedAt: string // yyyy-MM-dd
}

const roles: User["role"][] = ["관리자", "편집자", "멤버"]

export const users: User[] = Array.from({ length: 23 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0")

  return {
    id: `user-${number}`,
    name: `샘플 사용자 ${number}`,
    email: `user${number}@example.com`,
    role: roles[index % roles.length],
    active: index % 4 !== 3,
    joinedAt: `2026-${String((index % 12) + 1).padStart(2, "0")}-${String((index % 27) + 1).padStart(2, "0")}`,
  }
})

export const stats = [
  { label: "전체 사용자", value: users.length, unit: "명" },
  { label: "활성 사용자", value: users.filter((user) => user.active).length, unit: "명" },
  { label: "이번 달 주문", value: 1284, unit: "건" },
  { label: "이번 달 매출", value: 12450000, unit: "원" },
]
