import { format, parseISO } from "date-fns"

// "2026-03-05" 형태의 날짜 문자열을 화면 표시용으로 변환
export function formatDate(value: string) {
  return format(parseISO(value), "yyyy.MM.dd")
}

const numberFormatter = new Intl.NumberFormat("ko-KR")

export function formatNumber(value: number) {
  return numberFormatter.format(value)
}
