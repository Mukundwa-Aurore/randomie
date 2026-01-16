export type KuraUserType = "creator" | "viewer"

export type KuraActionType =
  | "view"
  | "download"
  | "permission_request"
  | "permission_approved"
  | "permission_rejected"
  | "permission_more_details"
  | "permission_cancelled"
  | "license_purchase"
  | "reuse_reference"

export interface BlockchainLog {
  txHash: string
  blockNumber: number
  timestamp: string
}

export interface ActivityRecord {
  id: string
  artworkId: string
  artworkHash?: string
  artworkTitle?: string
  creatorId?: string
  creatorUsername?: string
  actorId?: string
  actorUsername?: string
  actionType: KuraActionType
  details?: Record<string, unknown>
  blockchain: BlockchainLog
}

export interface Notification {
  id: string
  recipientId: string
  recipientType: KuraUserType
  artworkId?: string
  artworkTitle?: string
  actionType: KuraActionType
  actorUsername?: string
  actorId?: string
  timestamp: string
  blockchain: BlockchainLog
  isRead: boolean
}

export type PermissionRequestStatus = "pending" | "approved" | "rejected" | "needs_more_details" | "cancelled"

export interface PermissionRequest {
  id: string
  artworkId: string
  artworkTitle?: string
  artworkHash?: string
  creatorId: string
  creatorUsername?: string
  viewerId: string
  viewerUsername?: string
  status: PermissionRequestStatus
  viewerMessage?: string
  creatorMessage?: string
  createdAt: string
  updatedAt: string
  blockchain: BlockchainLog
}

export interface LicenseGrant {
  id: string
  artworkId: string
  artworkTitle?: string
  creatorId?: string
  creatorUsername?: string
  viewerId: string
  viewerUsername?: string
  requestId?: string
  type: "paid" | "permission"
  status: "approved" | "pending" | "rejected" | "cancelled"
  createdAt: string
  updatedAt: string
  blockchain: BlockchainLog
}

const KEYS = {
  activity: "kura_activity_log",
  notifications: "kura_notifications",
  permissionRequests: "kura_permission_requests",
  licenses: "kura_licenses",
} as const

function safeJsonParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeJson<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function generateId(prefix: string) {
  const uuid = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2)
  return `${prefix}_${uuid}`
}

export function createBlockchainLog(seed: string): BlockchainLog {
  const timestamp = new Date().toISOString()
  let txHash = "0x"
  for (let i = 0; i < seed.length; i++) {
    txHash += seed.charCodeAt(i).toString(16).padStart(2, "0")
    if (txHash.length >= 66) break
  }
  txHash = txHash.padEnd(66, "0")
  return {
    txHash,
    blockNumber: Math.floor(Math.random() * 1_000_000_000),
    timestamp,
  }
}

export function listActivity(): ActivityRecord[] {
  return safeJsonParse<ActivityRecord[]>(localStorage.getItem(KEYS.activity), [])
}

export function appendActivity(record: Omit<ActivityRecord, "id" | "blockchain"> & { seed: string }): ActivityRecord {
  const created: ActivityRecord = {
    id: generateId("act"),
    ...record,
    blockchain: createBlockchainLog(record.seed),
  }
  const all = listActivity()
  all.unshift(created)
  writeJson(KEYS.activity, all)
  return created
}

export function listNotifications(): Notification[] {
  return safeJsonParse<Notification[]>(localStorage.getItem(KEYS.notifications), [])
}

export function addNotification(notification: Omit<Notification, "id" | "timestamp" | "blockchain" | "isRead"> & { seed: string }) {
  const created: Notification = {
    id: generateId("not"),
    recipientId: notification.recipientId,
    recipientType: notification.recipientType,
    artworkId: notification.artworkId,
    artworkTitle: notification.artworkTitle,
    actionType: notification.actionType,
    actorUsername: notification.actorUsername,
    actorId: notification.actorId,
    timestamp: new Date().toISOString(),
    blockchain: createBlockchainLog(notification.seed),
    isRead: false,
  }
  const all = listNotifications()
  all.unshift(created)
  writeJson(KEYS.notifications, all)
  return created
}

export function markNotificationRead(notificationId: string) {
  const all = listNotifications()
  const next = all.map((n) => (n.id === notificationId ? { ...n, isRead: true } : n))
  writeJson(KEYS.notifications, next)
}

export function countUnreadNotifications(recipientId: string) {
  return listNotifications().filter((n) => n.recipientId === recipientId && !n.isRead).length
}

export function listPermissionRequests(): PermissionRequest[] {
  return safeJsonParse<PermissionRequest[]>(localStorage.getItem(KEYS.permissionRequests), [])
}

export function upsertPermissionRequest(req: PermissionRequest) {
  const all = listPermissionRequests()
  const idx = all.findIndex((r) => r.id === req.id)
  if (idx >= 0) all[idx] = req
  else all.unshift(req)
  writeJson(KEYS.permissionRequests, all)
}

export function createPermissionRequest(input: {
  artworkId: string
  artworkTitle?: string
  artworkHash?: string
  creatorId: string
  creatorUsername?: string
  viewerId: string
  viewerUsername?: string
  viewerMessage?: string
}) {
  const now = new Date().toISOString()
  const req: PermissionRequest = {
    id: generateId("pr"),
    artworkId: input.artworkId,
    artworkTitle: input.artworkTitle,
    artworkHash: input.artworkHash,
    creatorId: input.creatorId,
    creatorUsername: input.creatorUsername,
    viewerId: input.viewerId,
    viewerUsername: input.viewerUsername,
    status: "pending",
    viewerMessage: input.viewerMessage,
    createdAt: now,
    updatedAt: now,
    blockchain: createBlockchainLog(`permission_request_${input.viewerId}_${input.artworkId}_${now}`),
  }
  upsertPermissionRequest(req)
  return req
}

export function updatePermissionRequestStatus(input: {
  requestId: string
  status: PermissionRequestStatus
  creatorMessage?: string
}) {
  const all = listPermissionRequests()
  const found = all.find((r) => r.id === input.requestId)
  if (!found) return null

  const updated: PermissionRequest = {
    ...found,
    status: input.status,
    creatorMessage: input.creatorMessage,
    updatedAt: new Date().toISOString(),
    blockchain: createBlockchainLog(`permission_${input.status}_${found.viewerId}_${found.artworkId}_${Date.now()}`),
  }
  upsertPermissionRequest(updated)
  return updated
}

export function listLicenses(): LicenseGrant[] {
  return safeJsonParse<LicenseGrant[]>(localStorage.getItem(KEYS.licenses), [])
}

export function upsertLicense(license: LicenseGrant) {
  const all = listLicenses()
  const idx = all.findIndex((l) => l.id === license.id)
  if (idx >= 0) all[idx] = license
  else all.unshift(license)
  writeJson(KEYS.licenses, all)
}

export function createLicense(input: {
  artworkId: string
  artworkTitle?: string
  creatorId?: string
  creatorUsername?: string
  viewerId: string
  viewerUsername?: string
  requestId?: string
  type: "paid" | "permission"
  status: LicenseGrant["status"]
  seed: string
}) {
  const now = new Date().toISOString()
  const license: LicenseGrant = {
    id: generateId("lic"),
    artworkId: input.artworkId,
    artworkTitle: input.artworkTitle,
    creatorId: input.creatorId,
    creatorUsername: input.creatorUsername,
    viewerId: input.viewerId,
    viewerUsername: input.viewerUsername,
    requestId: input.requestId,
    type: input.type,
    status: input.status,
    createdAt: now,
    updatedAt: now,
    blockchain: createBlockchainLog(input.seed),
  }
  upsertLicense(license)
  return license
}

export function updateLicenseStatus(input: { licenseId: string; status: LicenseGrant["status"]; seed?: string }) {
  const all = listLicenses()
  const found = all.find((l) => l.id === input.licenseId)
  if (!found) return null

  const updated: LicenseGrant = {
    ...found,
    status: input.status,
    updatedAt: new Date().toISOString(),
    blockchain: createBlockchainLog(input.seed || `license_${input.status}_${found.viewerId}_${found.artworkId}_${Date.now()}`),
  }
  upsertLicense(updated)
  return updated
}
