"use client"

import { useEffect, useState, type ReactNode } from "react"
import { WagmiProvider } from "wagmi"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ThemeProvider } from "next-themes"
import { config } from "@/lib/wagmi"

// 여러 지갑 확장프로그램이 window.ethereum 을 동시에 정의하려다 발생하는
// "Cannot redefine property: ethereum" 에러를 무해하게 무시한다.
// 우리 코드가 아닌 확장프로그램이 던지는 에러라 Next.js 에러 오버레이만 막으면 된다.
function useSilenceWalletConflictError() {
  useEffect(() => {
    const isWalletConflict = (message?: string) =>
      !!message && message.includes("Cannot redefine property: ethereum")

    const onError = (event: ErrorEvent) => {
      if (isWalletConflict(event.message)) {
        event.preventDefault()
        event.stopImmediatePropagation()
      }
    }

    const onRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason
      const message = typeof reason === "string" ? reason : reason?.message
      if (isWalletConflict(message)) {
        event.preventDefault()
      }
    }

    window.addEventListener("error", onError)
    window.addEventListener("unhandledrejection", onRejection)
    return () => {
      window.removeEventListener("error", onError)
      window.removeEventListener("unhandledrejection", onRejection)
    }
  }, [])
}

// 앱 전체를 ThemeProvider + WagmiProvider + QueryClientProvider 로 감싸는 클라이언트 경계 컴포넌트
export function Providers({ children }: { children: ReactNode }) {
  useSilenceWalletConflictError()

  // QueryClient 는 렌더마다 새로 만들지 않도록 state 로 한 번만 생성
  const [queryClient] = useState(() => new QueryClient())

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      </WagmiProvider>
    </ThemeProvider>
  )
}
