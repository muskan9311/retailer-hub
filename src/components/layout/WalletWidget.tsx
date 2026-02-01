import { Wallet, ArrowUpRight, ArrowDownRight, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { BalanceCard } from "./BalanceCard";

interface WalletWidgetProps {
  mainBalance: number;
  aepsBalance: number;
  className?: string;
  onRefresh?: () => void;
  onAddMoney?: () => void;
  onTransfer?: () => void;
  onMoveToBank?: () => void;
}

export function WalletWidget({
  mainBalance,
  aepsBalance,
  className,
  onRefresh,
  onAddMoney,
  onTransfer,
  onMoveToBank,
}: WalletWidgetProps) {
  const mainWalletActions = [
    { icon: ArrowDownRight, title: "Add Money", onClick: onAddMoney },
    { icon: ArrowUpRight, title: "Transfer", onClick: onTransfer },
  ];

  const aepsActions = [
    { icon: ArrowUpRight, title: "Move to Bank", onClick: onMoveToBank },
  ];

  return (
    <div className={cn("flex items-center gap-4", className)}>
      {/* Main Wallet */}
      <BalanceCard
        label="Main Balance"
        balance={mainBalance}
        icon={Wallet}
        variant="primary"
        actions={mainWalletActions}
        href="/wallet"
      />

      {/* AEPS Wallet */}
      <BalanceCard
        label="AEPS Balance"
        balance={aepsBalance}
        variant="accent"
        actions={aepsActions}
        href="/wallet"
      />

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
