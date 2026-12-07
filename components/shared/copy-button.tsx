"use client"

import { useState } from "react"
import { CheckIcon, CopyIcon } from "lucide-react"
import { toast } from "sonner"
import { useCopyToClipboard, useTimeout } from "usehooks-ts"

import { Button } from "@/components/ui/button"

export function CopyButton({
  value,
  className,
}: {
  value: string
  className?: string
}) {
  const [, copy] = useCopyToClipboard()
  const [copied, setCopied] = useState(false)

  // 2초 후 아이콘을 원래대로 되돌립니다.
  useTimeout(() => setCopied(false), copied ? 2000 : null)

  async function handleCopy() {
    if (await copy(value)) {
      setCopied(true)
    } else {
      toast.error("클립보드에 복사하지 못했습니다.")
    }
  }

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      className={className}
      onClick={handleCopy}
      aria-label={copied ? "복사됨" : "복사"}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
    </Button>
  )
}
