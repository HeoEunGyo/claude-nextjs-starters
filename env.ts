import { createEnv } from "@t3-oss/env-nextjs"
import { z } from "zod"

// 환경변수는 여기에서 선언하고 검증합니다. 사용할 때는 process.env 대신 env 를 import 하세요.
export const env = createEnv({
  client: {
    NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
  },
  runtimeEnv: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  },
  emptyStringAsUndefined: true,
})
