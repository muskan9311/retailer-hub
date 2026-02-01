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
    <div className="bg-card rounded-2xl border border-border p-6">
      <h2 className="text-lg font-semibold text-foreground mb-4">{title}</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="text-center p-4 rounded-xl bg-muted/50">
            <p className={cn("text-3xl font-bold", stat.valueClass || "text-foreground")}>
              {stat.value}
            </p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
