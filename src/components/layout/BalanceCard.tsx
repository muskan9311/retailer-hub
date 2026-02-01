import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface BalanceAction {
  icon: LucideIcon;
  title: string;
  onClick?: () => void;
}

interface BalanceCardProps {
  label: string;
  balance: number;
  icon?: LucideIcon;
  variant?: "primary" | "accent";
  actions?: BalanceAction[];
  className?: string;
  href?: string;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export function BalanceCard({
  label,
  balance,
  icon: Icon,
  variant = "primary",
  actions,
  className,
  href,
}: BalanceCardProps) {
  const variantStyles = {
    primary: {
      container: "bg-gradient-to-r from-primary to-primary/90 text-primary-foreground",
      iconBg: "bg-primary-foreground/20",
      actionHover: "hover:bg-primary-foreground/10",
    },
    accent: {
      container: "bg-gradient-to-r from-accent to-accent/90 text-accent-foreground",
      iconBg: "bg-accent-foreground/20",
      actionHover: "hover:bg-accent-foreground/10",
    },
  };

  const styles = variantStyles[variant];

  const content = (
    <>
      {Icon && (
        <div className={cn("p-1.5 rounded-lg", styles.iconBg)}>
          <Icon className="w-4 h-4" />
        </div>
      )}
      <div className="flex flex-col">
        <span className="text-[10px] uppercase tracking-wider opacity-80">{label}</span>
        <span className="text-lg font-bold tracking-tight high-contrast">
          {formatCurrency(balance)}
        </span>
      </div>
      {actions && actions.length > 0 && (
        <div className="flex gap-1 ml-2">
          {actions.map((action, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                action.onClick?.();
              }}
              className={cn("p-1 rounded transition-colors", styles.actionHover)}
              title={action.title}
            >
              <action.icon className="w-3.5 h-3.5" />
            </button>
          ))}
        </div>
      )}
    </>
  );

  const baseClasses = cn(
    "flex items-center gap-3 rounded-xl px-4 py-2.5 shadow-wallet",
    styles.container,
    href && "cursor-pointer hover:opacity-90 transition-opacity",
    className
  );

  if (href) {
    return (
      <Link to={href} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return <div className={baseClasses}>{content}</div>;
}
