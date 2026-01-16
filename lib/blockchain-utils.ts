/**
 * Simulates blockchain hash generation for artwork verification
 * In production, this would integrate with actual blockchain networks
 */
export function generateBlockchainHash(data: string): string {
  // Simulate SHA-256 hash generation
  let hash = 0
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash // Convert to 32bit integer
  }
  const hashString = Math.abs(hash).toString(16)
  const padded = hashString.padStart(64, "0")
  return "0x" + padded
}

/**
 * Verifies blockchain hash integrity
 * Returns true if hash matches the data
 */
export function verifyBlockchainHash(data: string, hash: string): boolean {
  return generateBlockchainHash(data) === hash
}

/**
 * Creates a blockchain record object with timestamp
 */
export function createBlockchainRecord(artworkId: string, creatorId: string, licenseType: string) {
  return {
    artworkId,
    creatorId,
    licenseType,
    timestamp: new Date().toISOString(),
    hash: generateBlockchainHash(`${artworkId}${creatorId}${licenseType}${Date.now()}`),
    blockNumber: Math.floor(Math.random() * 1000000000),
    confirmations: Math.floor(Math.random() * 50) + 1,
  }
}

/**
 * Simulates blockchain transaction for license purchases
 */
export function simulateLicenseTransaction(buyerId: string, artworkId: string, licenseType: string, price?: number) {
  const txHash = generateBlockchainHash(`tx_${buyerId}_${artworkId}_${Date.now()}`)
  return {
    transactionHash: txHash,
    from: buyerId,
    to: artworkId,
    value: price || 0,
    gasUsed: Math.floor(Math.random() * 100000) + 21000,
    timestamp: new Date().toISOString(),
    status: "confirmed",
  }
}
