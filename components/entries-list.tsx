"use client"

import { forwardRef, useImperativeHandle } from "react"
import { useReadContract } from "wagmi"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { GUESTBOOK_ABI, GUESTBOOK_ADDRESS, type GuestbookEntry } from "@/lib/contract"
import { shortenAddress, formatTimestamp } from "@/lib/format"
import { MessageSquare, RefreshCw } from "lucide-react"

export type EntriesListHandle = {
  refetch: () => void
}

// getEntries() 를 읽어 카드 리스트로 표시. ref 를 통해 외부에서 refetch 가능
export const EntriesList = forwardRef<EntriesListHandle>(function EntriesList(_, ref) {
  const { data, isLoading, isError, refetch, isRefetching } = useReadContract({
    address: GUESTBOOK_ADDRESS,
    abi: GUESTBOOK_ABI,
    functionName: "getEntries",
  })

  useImperativeHandle(ref, () => ({ refetch }), [refetch])

  // 최신 항목이 위로 오도록 역순 정렬
  const entries = ((data as GuestbookEntry[] | undefined) ?? []).slice().reverse()

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <MessageSquare className="h-5 w-5 text-muted-foreground" />
          방명록 {entries.length > 0 && <span className="text-muted-foreground">({entries.length})</span>}
        </h2>
        <button
          type="button"
          onClick={() => refetch()}
          className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <RefreshCw className={`h-4 w-4 ${isRefetching ? "animate-spin" : ""}`} />
          새로고침
        </button>
      </div>

      {isLoading ? (
        <SkeletonList />
      ) : isError ? (
        <Card>
          <CardContent className="py-8 text-center text-sm text-destructive">
            방명록을 불러오지 못했습니다. 컨트랙트 주소와 네트워크(Sepolia)를 확인해주세요.
          </CardContent>
        </Card>
      ) : entries.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-sm text-muted-foreground">
            아직 남겨진 방명록이 없습니다. 첫 번째 메시지를 남겨보세요!
          </CardContent>
        </Card>
      ) : (
        <ul className="flex flex-col gap-3">
          {entries.map((entry, i) => (
            <li key={`${entry.author}-${entry.timestamp}-${i}`}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                  <span className="font-mono text-sm font-medium">{shortenAddress(entry.author)}</span>
                  <time className="text-xs text-muted-foreground">{formatTimestamp(entry.timestamp)}</time>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="whitespace-pre-wrap text-pretty leading-relaxed">{entry.message}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
})

function SkeletonList() {
  return (
    <ul className="flex flex-col gap-3">
      {[0, 1, 2].map((i) => (
        <li key={i}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="h-4 w-28 animate-pulse rounded bg-muted" />
              <div className="h-3 w-24 animate-pulse rounded bg-muted" />
            </CardHeader>
            <CardContent className="pt-0">
              <div className="h-4 w-full animate-pulse rounded bg-muted" />
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  )
}
