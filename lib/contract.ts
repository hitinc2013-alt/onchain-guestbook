import type { Abi } from "viem"

// 온체인 방명록 컨트랙트 주소 (Sepolia). 실제 배포한 주소로 교체하세요.
export const GUESTBOOK_ADDRESS = "0x3237682e1D69067bD8D01099Ef467374f37f8cC8" as const

// 컨트랙트 ABI
// - sign(string message): 방명록 작성
// - getEntries(): 작성된 방명록 목록 조회
export const GUESTBOOK_ABI = [
  {
    type: "function",
    name: "sign",
    stateMutability: "nonpayable",
    inputs: [{ name: "message", type: "string" }],
    outputs: [],
  },
  {
    type: "function",
    name: "getEntries",
    stateMutability: "view",
    inputs: [],
    outputs: [
      {
        name: "",
        type: "tuple[]",
        components: [
          { name: "author", type: "address" },
          { name: "message", type: "string" },
          { name: "timestamp", type: "uint256" },
        ],
      },
    ],
  },
] as const satisfies Abi

// getEntries() 가 반환하는 단일 방명록 항목 타입
export type GuestbookEntry = {
  author: `0x${string}`
  message: string
  timestamp: bigint
}
