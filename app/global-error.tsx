"use client"

// 루트 레이아웃까지 실패한 경우의 화면. html/body와 전역 스타일을 직접 포함해야 합니다.
import "./globals.css"

export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="ko">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 p-6">
        <title>오류</title>
        <h1 className="text-xl font-semibold">문제가 발생했습니다</h1>
        <button
          type="button"
          className="rounded-lg border px-4 py-2 text-sm"
          onClick={() => retry()}
        >
          다시 시도
        </button>
      </body>
    </html>
  )
}
