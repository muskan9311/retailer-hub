interface ReportSummaryProps {
  totalTransactions: number;
  successCount: number;
  totalVolume: number;
  totalCommission: number;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export function ReportSummary({
  totalTransactions,
  successCount,
  totalVolume,
  totalCommission,
}: ReportSummaryProps) {
  const successRate = totalTransactions > 0
    ? Math.round((successCount / totalTransactions) * 100)
    : 0;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
      <div className="bg-card rounded-xl border border-border p-3 sm:p-4">
        <p className="text-xs sm:text-sm text-muted-foreground">Total Transactions</p>
        <p className="text-lg sm:text-2xl font-bold text-foreground">{totalTransactions}</p>
      </div>
      <div className="bg-card rounded-xl border border-border p-3 sm:p-4">
        <p className="text-xs sm:text-sm text-muted-foreground">Success Rate</p>
        <p className="text-lg sm:text-2xl font-bold text-success">{successRate}%</p>
      </div>
      <div className="bg-card rounded-xl border border-border p-3 sm:p-4">
        <p className="text-xs sm:text-sm text-muted-foreground">Total Volume</p>
        <p className="text-lg sm:text-2xl font-bold text-foreground">{formatCurrency(totalVolume)}</p>
      </div>
      <div className="bg-card rounded-xl border border-border p-3 sm:p-4">
        <p className="text-xs sm:text-sm text-muted-foreground">Commission Earned</p>
        <p className="text-lg sm:text-2xl font-bold text-success">{formatCurrency(totalCommission)}</p>
      </div>
    </div>
  );
}
