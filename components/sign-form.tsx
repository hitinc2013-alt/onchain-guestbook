"use client"

import { useEffect, useState } from "react"
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useChainId, useSwitchChain } from "wagmi"
import { sepolia } from "wagmi/chains"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { GUESTBOOK_ABI, GUESTBOOK_ADDRESS } from "@/lib/contract"
import { Loader2, PenLine } from "lucide-react"

// 방명록 작성 폼: sign(string) 호출 후 확정 대기 상태 표시
export function SignForm({ onSigned }: { onSigned?: () => void }) {
  const [message, setMessage] = useState("")
  const { isConnected } = useAccount()
  const chainId = useChainId()
  const { switchChain } = useSwitchChain()

  const { data: hash, writeContract, isPending, error, reset } = useWriteContract()

  // 트랜잭션 확정(영수증) 대기
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  })

  // 확정되면 입력 초기화 + 목록 새로고침 트리거
  useEffect(() => {
    if (isConfirmed) {
      setMessage("")
      reset()
      onSigned?.()
    }
  }, [isConfirmed, onSigned, reset])

  const wrongNetwork = isConnected && chainId !== sepolia.id

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!message.trim()) return
    writeContract({
      address: GUESTBOOK_ADDRESS,
      abi: GUESTBOOK_ABI,
      functionName: "sign",
      args: [message.trim()],
    })
  }

  const busy = isPending || isConfirming

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <Textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={isConnected ? "방명록에 남길 메시지를 입력하세요..." : "먼저 지갑을 연결해주세요"}
        disabled={!isConnected || busy}
        rows={3}
        className="resize-none"
      />

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {isPending && "지갑에서 서명을 기다리는 중..."}
          {isConfirming && "트랜잭션 확정 대기 중..."}
          {!busy && error && <span className="text-destructive">{shortError(error.message)}</span>}
        </p>

        {wrongNetwork ? (
          <Button type="button" variant="outline" onClick={() => switchChain({ chainId: sepolia.id })}>
            Sepolia 로 전환
          </Button>
        ) : (
          <Button type="submit" disabled={!isConnected || busy || !message.trim()}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <PenLine className="h-4 w-4" />}
            {isPending ? "서명 중..." : isConfirming ? "기록 중..." : "남기기"}
          </Button>
        )}
      </div>
    </form>
  )
}

// 긴 에러 메시지를 첫 줄만 표시
function shortError(msg: string) {
  return msg.split("\n")[0]
}
