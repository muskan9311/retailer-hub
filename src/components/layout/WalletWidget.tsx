import { Wallet, ArrowUpRight, ArrowDownRight, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

interface WalletWidgetProps {
  mainBalance: number;
  aepsBalance: number;
  className?: string;
  onRefresh?: () => void;
}

export function WalletWidget({ 
  mainBalance, 
  aepsBalance, 
  className,
  onRefresh 
}: WalletWidgetProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className={cn("flex items-center gap-4", className)}>
      {/* Main Wallet */}
      <div className="flex items-center gap-3 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-xl px-4 py-2.5 shadow-wallet">
        <div className="p-1.5 bg-primary-foreground/20 rounded-lg">
          <Wallet className="w-4 h-4" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-wider opacity-80">Main Balance</span>
          <span className="text-lg font-bold tracking-tight high-contrast">
            {formatCurrency(mainBalance)}
          </span>
        </div>
        <div className="flex gap-1 ml-2">
          <button className="p-1 hover:bg-primary-foreground/10 rounded transition-colors" title="Add Money">
            <ArrowDownRight className="w-3.5 h-3.5" />
          </button>
          <button className="p-1 hover:bg-primary-foreground/10 rounded transition-colors" title="Transfer">
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* AEPS Wallet */}
      <div className="flex items-center gap-3 bg-gradient-to-r from-accent to-accent/90 text-accent-foreground rounded-xl px-4 py-2.5 shadow-wallet">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-wider opacity-80">AEPS Balance</span>
          <span className="text-lg font-bold tracking-tight high-contrast">
            {formatCurrency(aepsBalance)}
          </span>
        </div>
        <button 
          className="p-1.5 hover:bg-accent-foreground/10 rounded-lg transition-colors" 
          title="Move to Bank"
        >
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      {/* Refresh Button */}
      <button 
        onClick={onRefresh}
        className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
        title="Refresh Balances"
      >
        <RefreshCw className="w-4 h-4" />
      </button>
    </div>
  );
}
