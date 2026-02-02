import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import {
  Wallet,
  ArrowDownRight,
  ArrowUpRight,
  CreditCard,
  Building,
} from "lucide-react";
import {
  WalletCard,
  WalletStats,
  LoadWallet,
  TransferMoney,
  openTransferDialog,
  WalletHistory,
} from "@/components/wallet";

export default function WalletPage() {
  const [walletBalance] = useState(45230);
  const [aepsBalance] = useState(12500);

  const mainWalletActions = [
    {
      icon: ArrowDownRight,
      label: "Add Money",
      onClick: () => {
        const loadBtn = document.getElementById("load-wallet-trigger");
        if (loadBtn) loadBtn.click();
      },
    },
    {
      icon: ArrowUpRight,
      label: "Transfer",
      onClick: () => openTransferDialog("wallet"),
    },
  ];

  const aepsWalletActions = [
    {
      icon: Building,
      label: "Move to Bank",
      onClick: () => openTransferDialog("aeps"),
    },
  ];

  return (
    <MainLayout>
      <div className="w-full max-w-6xl mx-auto space-y-4 sm:space-y-6">
        <h1 className="text-xl sm:text-2xl font-bold text-foreground">Wallet Management</h1>

        {/* Wallet Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
          <WalletCard
            title="Main Wallet"
            balance={walletBalance}
            icon={Wallet}
            variant="primary"
            actions={mainWalletActions}
          />
          <WalletCard
            title="AEPS Balance"
            balance={aepsBalance}
            icon={CreditCard}
            variant="accent"
            actions={aepsWalletActions}
          />
        </div>

        {/* Quick Stats */}
        <WalletStats
          todayEarnings={542}
          todayLoad={10000}
          todaySpent={8245}
          pendingSettlement={3200}
        />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6">
          {/* Load Wallet Section */}
          <div className="lg:col-span-2">
            <LoadWallet />
          </div>

          {/* Wallet History Section */}
          <div className="lg:col-span-3">
            <WalletHistory />
          </div>
        </div>

        {/* Transfer Money Dialog */}
        <TransferMoney walletBalance={walletBalance} aepsBalance={aepsBalance} />
      </div>
    </MainLayout>
  );
}
