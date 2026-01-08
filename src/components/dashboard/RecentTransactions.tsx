import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Printer, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface Transaction {
  id: string;
  type: string;
  customer: string;
  amount: number;
  commission: number;
  status: "success" | "pending" | "failed";
  date: string;
}

const recentTransactions: Transaction[] = [
  { id: "TXN001234", type: "Mobile Recharge", customer: "9876543210", amount: 299, commission: 4.50, status: "success", date: "2024-01-08 14:32" },
  { id: "TXN001233", type: "AEPS Withdrawal", customer: "XXXX-XXXX-1234", amount: 5000, commission: 15.00, status: "success", date: "2024-01-08 14:15" },
  { id: "TXN001232", type: "Electricity Bill", customer: "WBSEDCL", amount: 1250, commission: 6.25, status: "pending", date: "2024-01-08 13:58" },
  { id: "TXN001231", type: "Money Transfer", customer: "SBI - 4521", amount: 10000, commission: 25.00, status: "success", date: "2024-01-08 13:42" },
  { id: "TXN001230", type: "DTH Recharge", customer: "Tata Play", amount: 399, commission: 8.00, status: "failed", date: "2024-01-08 13:28" },
];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export function RecentTransactions() {
  return (
    <section className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">Recent Transactions</h2>
        <Link to="/reports">
          <Button variant="ghost" size="sm" className="text-accent hover:text-accent">
            View All <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </Link>
      </div>
      
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Transaction</th>
                <th>Service</th>
                <th>Customer</th>
                <th className="text-right">Amount</th>
                <th className="text-right">Commission</th>
                <th>Status</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((txn) => (
                <tr key={txn.id} className="hover:bg-muted/30 transition-colors">
                  <td>
                    <div>
                      <p className="font-medium text-foreground">{txn.id}</p>
                      <p className="text-xs text-muted-foreground">{txn.date}</p>
                    </div>
                  </td>
                  <td className="font-medium">{txn.type}</td>
                  <td className="text-muted-foreground">{txn.customer}</td>
                  <td className="text-right font-semibold">{formatCurrency(txn.amount)}</td>
                  <td className="text-right text-success font-medium">+{formatCurrency(txn.commission)}</td>
                  <td>
                    <Badge variant={txn.status}>
                      {txn.status.charAt(0).toUpperCase() + txn.status.slice(1)}
                    </Badge>
                  </td>
                  <td className="text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Printer className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
