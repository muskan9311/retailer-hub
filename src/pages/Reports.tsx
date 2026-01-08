import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Download, 
  Printer, 
  Filter, 
  Calendar,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Transaction {
  id: string;
  type: string;
  customer: string;
  amount: number;
  commission: number;
  status: "success" | "pending" | "failed";
  date: string;
  operator?: string;
}

const transactions: Transaction[] = [
  { id: "TXN001240", type: "Mobile Recharge", customer: "9876543210", amount: 299, commission: 4.50, status: "success", date: "2024-01-08 15:45", operator: "Jio" },
  { id: "TXN001239", type: "AEPS Withdrawal", customer: "XXXX-XXXX-5678", amount: 10000, commission: 30.00, status: "success", date: "2024-01-08 15:30", operator: "SBI" },
  { id: "TXN001238", type: "Electricity Bill", customer: "WBSEDCL-123456", amount: 2500, commission: 12.50, status: "pending", date: "2024-01-08 15:15", operator: "WBSEDCL" },
  { id: "TXN001237", type: "Money Transfer", customer: "HDFC - 4521", amount: 15000, commission: 37.50, status: "success", date: "2024-01-08 15:00", operator: "HDFC" },
  { id: "TXN001236", type: "DTH Recharge", customer: "Tata Play", amount: 399, commission: 8.00, status: "failed", date: "2024-01-08 14:45", operator: "Tata Play" },
  { id: "TXN001235", type: "Mobile Recharge", customer: "8765432109", amount: 199, commission: 3.00, status: "success", date: "2024-01-08 14:30", operator: "Airtel" },
  { id: "TXN001234", type: "FASTag Recharge", customer: "ICICI FASTag", amount: 500, commission: 7.50, status: "success", date: "2024-01-08 14:15", operator: "ICICI" },
  { id: "TXN001233", type: "Water Bill", customer: "KMC-789012", amount: 850, commission: 4.25, status: "success", date: "2024-01-08 14:00", operator: "KMC" },
  { id: "TXN001232", type: "Gas Bill", customer: "IGL-456789", amount: 1200, commission: 6.00, status: "pending", date: "2024-01-08 13:45", operator: "IGL" },
  { id: "TXN001231", type: "AEPS Balance", customer: "XXXX-XXXX-9012", amount: 0, commission: 2.00, status: "success", date: "2024-01-08 13:30", operator: "PNB" },
];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

const serviceTypes = ["All", "Mobile Recharge", "AEPS", "Money Transfer", "Bill Payment", "DTH"];
const statusFilters = ["All", "Success", "Pending", "Failed"];

export default function Reports() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedService, setSelectedService] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredTransactions = transactions.filter((txn) => {
    const matchesSearch = 
      txn.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      txn.customer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesService = selectedService === "All" || txn.type.includes(selectedService);
    const matchesStatus = selectedStatus === "All" || txn.status === selectedStatus.toLowerCase();
    return matchesSearch && matchesService && matchesStatus;
  });

  const totalCommission = filteredTransactions
    .filter(t => t.status === "success")
    .reduce((sum, t) => sum + t.commission, 0);

  const totalVolume = filteredTransactions
    .filter(t => t.status === "success")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Transaction Reports</h1>
            <p className="text-muted-foreground">View and export your transaction history</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              Today
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-sm text-muted-foreground">Total Transactions</p>
            <p className="text-2xl font-bold text-foreground">{filteredTransactions.length}</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-sm text-muted-foreground">Success Rate</p>
            <p className="text-2xl font-bold text-success">
              {Math.round((filteredTransactions.filter(t => t.status === "success").length / filteredTransactions.length) * 100)}%
            </p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-sm text-muted-foreground">Total Volume</p>
            <p className="text-2xl font-bold text-foreground">{formatCurrency(totalVolume)}</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-sm text-muted-foreground">Commission Earned</p>
            <p className="text-2xl font-bold text-success">{formatCurrency(totalCommission)}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by Transaction ID or Customer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Service Filter */}
            <div className="flex gap-2 flex-wrap">
              {serviceTypes.slice(0, 4).map((type) => (
                <Button
                  key={type}
                  variant={selectedService === type ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedService(type)}
                  className={cn(
                    selectedService === type && "bg-accent hover:bg-accent/90"
                  )}
                >
                  {type}
                </Button>
              ))}
            </div>

            {/* Status Filter */}
            <div className="flex gap-2">
              {statusFilters.map((status) => (
                <Button
                  key={status}
                  variant={selectedStatus === status ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedStatus(status)}
                  className={cn(
                    selectedStatus === status && "bg-primary"
                  )}
                >
                  {status}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Transaction</th>
                  <th>Service</th>
                  <th>Customer</th>
                  <th>Operator</th>
                  <th className="text-right">Amount</th>
                  <th className="text-right">Commission</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((txn) => (
                  <tr key={txn.id} className="hover:bg-muted/30 transition-colors">
                    <td>
                      <div>
                        <p className="font-mono font-medium text-foreground">{txn.id}</p>
                        <p className="text-xs text-muted-foreground">{txn.date}</p>
                      </div>
                    </td>
                    <td className="font-medium">{txn.type}</td>
                    <td className="text-muted-foreground">{txn.customer}</td>
                    <td className="text-muted-foreground">{txn.operator}</td>
                    <td className="text-right font-semibold">
                      {txn.amount > 0 ? formatCurrency(txn.amount) : "—"}
                    </td>
                    <td className="text-right text-success font-medium">
                      +{formatCurrency(txn.commission)}
                    </td>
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

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Showing {filteredTransactions.length} transactions
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
                1
              </Button>
              <Button variant="outline" size="sm">
                2
              </Button>
              <Button variant="outline" size="sm">
                3
              </Button>
              <Button variant="outline" size="sm">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
