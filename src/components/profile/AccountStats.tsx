import { cn } from "@/lib/utils";

interface StatItem {
  value: string | number;
  label: string;
  valueClass?: string;
}

interface AccountStatsProps {
  stats: StatItem[];
  title?: string;
}

export function AccountStats({ stats, title = "Account Statistics" }: AccountStatsProps) {
  return (
    <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
      <h2 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4">{title}</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="text-center p-3 sm:p-4 rounded-lg sm:rounded-xl bg-muted/50">
            <p className={cn("text-xl sm:text-3xl font-bold", stat.valueClass || "text-foreground")}>
              {stat.value}
            </p>
            <p className="text-[10px] sm:text-sm text-muted-foreground leading-tight mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
