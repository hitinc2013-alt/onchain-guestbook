import type { Abi } from "viem"

// 온체인 방명록 컨트랙트 주소 (Sepolia). 실제 배포한 주소로 교체하세요.
export const GUESTBOOK_ADDRESS = "0xD157892Dfe0cf4Ce8ED6F2833FB82B34F33182EB" as const

// 컨트랙트 ABI
// - sign(string message): 방명록 작성
// - getEntries(): 작성된 방명록 목록 조회
export const GUESTBOOK_ABI = [
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "author",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "string",
        "name": "message",
        "type": "string"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "timestamp",
        "type": "uint256"
      }
    ],
    "name": "NewEntry",
    "type": "event"
  },
  {
    "inputs": [],
    "name": "getEntries",
    "outputs": [
      {
        "components": [
          {
            "internalType": "address",
            "name": "author",
            "type": "address"
          },
          {
            "internalType": "string",
            "name": "message",
            "type": "string"
          },
          {
            "internalType": "uint256",
            "name": "timestamp",
            "type": "uint256"
          }
        ],
        "internalType": "struct Guestbook.Entry[]",
        "name": "",
        "type": "tuple[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "message",
        "type": "string"
      }
    ],
    "name": "sign",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "total",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
] as const satisfies Abi

// getEntries() 가 반환하는 단일 방명록 항목 타입
export type GuestbookEntry = {
  author: `0x${string}`
  message: string
  timestamp: bigint
}
