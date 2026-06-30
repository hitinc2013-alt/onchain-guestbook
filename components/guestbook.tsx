"use client"

import { useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { WalletConnect } from "@/components/wallet-connect"
import { ThemeToggle } from "@/components/theme-toggle"
import { SignForm } from "@/components/sign-form"
import { EntriesList, type EntriesListHandle } from "@/components/entries-list"

export function Guestbook() {
  const listRef = useRef<EntriesListHandle>(null)

  // 트랜잭션 확정 후 목록 자동 새로고침
  function handleSigned() {
    listRef.current?.refetch()
  }

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-2xl flex-col gap-6 px-4 py-10">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">온체인 방명록</h1>
          <p className="text-sm text-muted-foreground">Sepolia 테스트넷에 메시지를 영원히 남겨보세요.</p>
        </div>
        <div className="flex items-center gap-2">
          <WalletConnect />
          <ThemeToggle />
        </div>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">메시지 남기기</CardTitle>
        </CardHeader>
        <CardContent>
          <SignForm onSigned={handleSigned} />
        </CardContent>
      </Card>

      <EntriesList ref={listRef} />
    </main>
  )
}
