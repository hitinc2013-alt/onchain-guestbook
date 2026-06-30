// 주소 축약: 0x1234...abcd 형태
export function shortenAddress(address?: string) {
  if (!address) return ""
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

// 컨트랙트의 uint256(초 단위) 타임스탬프를 사람이 읽을 수 있는 형태로 변환
export function formatTimestamp(timestamp: bigint) {
  const ms = Number(timestamp) * 1000
  if (!ms) return ""
  return new Date(ms).toLocaleString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  })
}
