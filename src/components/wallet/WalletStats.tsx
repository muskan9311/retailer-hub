import { TrendingUp, ArrowDownRight, ArrowUpRight, History, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatItem {
  icon: LucideIcon;
  label: string;
  value: number;
  color?: "default" | "success" | "warning";
}

interface WalletStatsProps {
  todayEarnings: number;
  todayLoad: number;
  todaySpent: number;
  pendingSettlement: number;
}

export function WalletStats({ todayEarnings, todayLoad, todaySpent, pendingSettlement }: WalletStatsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const stats: StatItem[] = [
    { icon: TrendingUp, label: "Today's Earnings", value: todayEarnings, color: "success" },
    { icon: ArrowDownRight, label: "Today's Load", value: todayLoad, color: "default" },
    { icon: ArrowUpRight, label: "Today's Spent", value: todaySpent, color: "default" },
    { icon: History, label: "Pending Settlement", value: pendingSettlement, color: "warning" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
      {stats.map((stat, index) => (
        <div key={index} className="bg-card rounded-xl border border-border p-3 sm:p-4">
          <div className="flex items-center gap-1.5 sm:gap-2 text-muted-foreground mb-1">
            <stat.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="text-xs sm:text-sm truncate">{stat.label}</span>
          </div>
          <p
            className={cn(
              "text-lg sm:text-2xl font-bold",
              stat.color === "success" && "text-success",
              stat.color === "warning" && "text-warning",
              stat.color === "default" && "text-foreground"
            )}
          >
            {formatCurrency(stat.value)}
          </p>
        </div>
      ))}
    </div>
  );
}
