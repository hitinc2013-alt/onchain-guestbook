"use client"

import { useAccount, useConnect, useDisconnect } from "wagmi"
import { injected } from "wagmi/connectors"
import { Button } from "@/components/ui/button"
import { shortenAddress } from "@/lib/format"
import { Wallet, LogOut } from "lucide-react"

// 지갑 연결/해제 버튼. 연결된 경우 축약된 주소를 함께 표시
export function WalletConnect() {
  const { address, isConnected } = useAccount()
  const { connect, isPending } = useConnect()
  const { disconnect } = useDisconnect()

  if (isConnected) {
    return (
      <div className="flex items-center gap-2">
        <span className="rounded-full bg-secondary px-3 py-1.5 font-mono text-sm text-secondary-foreground">
          {shortenAddress(address)}
        </span>
        <Button variant="outline" size="sm" onClick={() => disconnect()}>
          <LogOut className="h-4 w-4" />
          <span className="sr-only sm:not-sr-only sm:ml-1">연결 해제</span>
        </Button>
      </div>
    )
  }

  return (
    <Button size="sm" disabled={isPending} onClick={() => connect({ connector: injected() })}>
      <Wallet className="h-4 w-4" />
      {isPending ? "연결 중..." : "지갑 연결"}
    </Button>
  )
}
