import { useMediaQuery } from "usehooks-ts"

const MOBILE_BREAKPOINT = 768

// 서버와 첫 렌더에서는 false, 마운트 후 실제 화면 크기를 반영합니다.
export function useIsMobile() {
  return useMediaQuery(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`, {
    initializeWithValue: false,
  })
}
