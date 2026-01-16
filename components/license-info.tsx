interface LicenseInfoProps {
  type: "free" | "free-with-credit" | "paid" | "permission"
  price?: number
}

import { CreditCard, Eye, Gift, Hand } from "lucide-react"

export function LicenseInfo({ type, price }: LicenseInfoProps) {
  const licenseData = {
    free: {
      title: "Free to View",
      description: "Users can view your work but cannot download or use it",
      icon: Eye,
      iconClassName: "text-secondary",
      containerClassName: "border border-border bg-card",
    },
    "free-with-credit": {
      title: "Free with Credit",
      description: "Anyone can use your work if they provide proper attribution",
      icon: Gift,
      iconClassName: "text-primary",
      containerClassName: "border border-border bg-card",
    },
    paid: {
      title: "Paid License",
      description: "Users must purchase a license to use your work",
      icon: CreditCard,
      iconClassName: "text-accent",
      containerClassName: "border border-border bg-card",
      price,
    },
    permission: {
      title: "Permission Required",
      description: "Each use must be individually approved by you",
      icon: Hand,
      iconClassName: "text-muted-foreground",
      containerClassName: "border border-border bg-card",
    },
  }

  const license = licenseData[type]
  const Icon = license.icon

  return (
    <div className={`p-4 rounded-lg ${license.containerClassName}`}>
      <div className="flex items-start gap-3">
        <Icon className={`w-8 h-8 ${license.iconClassName}`} />
        <div className="flex-1">
          <h4 className="font-semibold mb-1">{license.title}</h4>
          <p className="text-sm text-muted-foreground">{license.description}</p>
          {license.price && <p className="text-lg font-bold mt-2 text-accent">${license.price}</p>}
        </div>
      </div>
    </div>
  )
}
