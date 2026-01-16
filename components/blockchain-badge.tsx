import { CheckCircle2, Clock } from "lucide-react"

export function BlockchainBadge({
  status = "verified",
  confirmations = 6,
}: { status?: string; confirmations?: number }) {
  if (status === "verified") {
    return (
      <div className="flex items-center gap-2 px-3 py-2 bg-green-500/10 text-green-400 rounded-lg border border-green-500/30">
        <CheckCircle2 className="w-4 h-4" />
        <div className="text-sm">
          <div className="font-semibold">Blockchain Verified</div>
          <div className="text-xs opacity-75">{confirmations} confirmations</div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-yellow-500/10 text-yellow-400 rounded-lg border border-yellow-500/30">
      <Clock className="w-4 h-4 animate-spin" />
      <div className="text-sm">
        <div className="font-semibold">Pending Verification</div>
        <div className="text-xs opacity-75">Processing...</div>
      </div>
    </div>
  )
}
