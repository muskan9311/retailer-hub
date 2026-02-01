import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface WalletCardAction {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
}

interface WalletCardProps {
  title: string;
  balance: number;
  icon: LucideIcon;
  variant?: "primary" | "accent";
  actions?: WalletCardAction[];
}

export function WalletCard({ title, balance, icon: Icon, variant = "primary", actions }: WalletCardProps) {
  const formatBalance = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div
      className={cn(
        "rounded-2xl p-6 shadow-wallet",
        variant === "primary"
          ? "bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground"
          : "bg-gradient-to-br from-accent via-accent to-accent/90 text-accent-foreground"
      )}
    >
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-sm opacity-80 uppercase tracking-wider">{title}</p>
          <p className="text-4xl font-bold mt-1">{formatBalance(balance)}</p>
        </div>
        <div
          className={cn(
            "p-3 rounded-xl",
            variant === "primary" ? "bg-primary-foreground/20" : "bg-accent-foreground/20"
          )}
        >
          <Icon className="w-6 h-6" />
        </div>
      </div>
      {actions && actions.length > 0 && (
        <div className="flex gap-3">
          {actions.map((action, index) => (
            <Button
              key={index}
              className={cn(
                "flex-1 border-0",
                variant === "primary"
                  ? "bg-primary-foreground/20 hover:bg-primary-foreground/30"
                  : "bg-accent-foreground/20 hover:bg-accent-foreground/30"
              )}
              onClick={action.onClick}
            >
              <action.icon className="w-4 h-4 mr-2" />
              {action.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
