import { Badge } from "@/components/ui/badge";
import { Shield, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type VerificationStatus = "verified" | "pending" | "rejected";

interface KYCItem {
  label: string;
  value: string;
  status: VerificationStatus;
}

interface KYCStatusProps {
  items: KYCItem[];
}

const statusConfig = {
  verified: {
    icon: CheckCircle2,
    badge: "success" as const,
    badgeText: "Verified",
    bgClass: "bg-success/5 border-success/20",
    iconClass: "text-success",
  },
  pending: {
    icon: Clock,
    badge: "pending" as const,
    badgeText: "Pending",
    bgClass: "bg-warning/5 border-warning/20",
    iconClass: "text-warning",
  },
  rejected: {
    icon: AlertCircle,
    badge: "failed" as const,
    badgeText: "Rejected",
    bgClass: "bg-destructive/5 border-destructive/20",
    iconClass: "text-destructive",
  },
};

export function KYCStatus({ items }: KYCStatusProps) {
  return (
    <div className="bg-card rounded-2xl border border-border p-6">
      <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
        <Shield className="w-5 h-5 text-accent" />
        KYC Status
      </h2>

      <div className="space-y-4">
        {items.map((item, index) => {
          const config = statusConfig[item.status];
          const Icon = config.icon;

          return (
            <div
              key={index}
              className={cn(
                "flex items-center justify-between p-3 rounded-xl border",
                config.bgClass
              )}
            >
              <div className="flex items-center gap-3">
                <Icon className={cn("w-5 h-5", config.iconClass)} />
                <div>
                  <p className="font-medium text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.value}</p>
                </div>
              </div>
              <Badge variant={config.badge}>{config.badgeText}</Badge>
            </div>
          );
        })}
      </div>
    </div>
  );
}
