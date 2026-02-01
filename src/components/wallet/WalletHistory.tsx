import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  History,
  ArrowDownRight,
  ArrowUpRight,
  Search,
  Filter,
  Download,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Transaction {
  id: number;
  type: "credit" | "debit";
  category: string;
  description: string;
  amount: number;
  date: string;
  balance: number;
  status: "success" | "pending" | "failed";
}

const allTransactions: Transaction[] = [
  { id: 1, type: "credit", category: "wallet_load", description: "Wallet Load - UPI", amount: 10000, date: "2024-01-08 14:00", balance: 45230, status: "success" },
  { id: 2, type: "debit", category: "recharge", description: "Mobile Recharge - 9876543210", amount: -299, date: "2024-01-08 13:45", balance: 35230, status: "success" },
  { id: 3, type: "credit", category: "commission", description: "Commission - AEPS", amount: 30, date: "2024-01-08 13:30", balance: 35529, status: "success" },
  { id: 4, type: "debit", category: "bill", description: "Electricity Bill - WBSEDCL", amount: -2500, date: "2024-01-08 13:15", balance: 35499, status: "success" },
  { id: 5, type: "credit", category: "wallet_load", description: "Wallet Load - Bank Transfer", amount: 20000, date: "2024-01-08 12:00", balance: 37999, status: "success" },
  { id: 6, type: "debit", category: "transfer", description: "Bank Transfer - HDFC ****4532", amount: -5000, date: "2024-01-07 18:30", balance: 17999, status: "success" },
  { id: 7, type: "credit", category: "commission", description: "Commission - DMT", amount: 25, date: "2024-01-07 16:20", balance: 22999, status: "success" },
  { id: 8, type: "debit", category: "dmt", description: "Money Transfer - Ramesh Kumar", amount: -10000, date: "2024-01-07 16:15", balance: 22974, status: "success" },
  { id: 9, type: "debit", category: "recharge", description: "DTH Recharge - Tata Play", amount: -349, date: "2024-01-07 14:00", balance: 32974, status: "pending" },
  { id: 10, type: "credit", category: "refund", description: "Refund - Failed Recharge", amount: 199, date: "2024-01-07 11:30", balance: 33323, status: "success" },
];

const categories = [
  { value: "all", label: "All Transactions" },
  { value: "wallet_load", label: "Wallet Load" },
  { value: "commission", label: "Commission" },
  { value: "recharge", label: "Recharge" },
  { value: "bill", label: "Bill Payment" },
  { value: "dmt", label: "Money Transfer" },
  { value: "transfer", label: "Bank Transfer" },
  { value: "refund", label: "Refunds" },
];

export function WalletHistory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState<"all" | "credit" | "debit">("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Math.abs(amount));
  };

  // Filter transactions
  const filteredTransactions = allTransactions.filter((txn) => {
    const matchesSearch = txn.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || txn.category === categoryFilter;
    const matchesType = typeFilter === "all" || txn.type === typeFilter;
    return matchesSearch && matchesCategory && matchesType;
  });

  // Pagination
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Calculate totals
  const totalCredit = filteredTransactions
    .filter((t) => t.type === "credit")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalDebit = filteredTransactions
    .filter((t) => t.type === "debit")
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  return (
    <div className="bg-card rounded-2xl border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <History className="w-5 h-5 text-accent" />
          Wallet History
        </h2>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat.value} value={cat.value}>
                {cat.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex rounded-lg border border-border overflow-hidden">
          {(["all", "credit", "debit"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setTypeFilter(type)}
              className={cn(
                "px-3 py-2 text-sm capitalize",
                typeFilter === type
                  ? "bg-accent text-accent-foreground"
                  : "hover:bg-muted"
              )}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="flex gap-4 mb-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Credits:</span>
          <span className="font-medium text-success">{formatCurrency(totalCredit)}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Debits:</span>
          <span className="font-medium text-foreground">{formatCurrency(totalDebit)}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Transactions:</span>
          <span className="font-medium">{filteredTransactions.length}</span>
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-2">
        {paginatedTransactions.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <History className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No transactions found</p>
          </div>
        ) : (
          paginatedTransactions.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "p-2 rounded-lg",
                    item.type === "credit"
                      ? "bg-success/10 text-success"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {item.type === "credit" ? (
                    <ArrowDownRight className="w-4 h-4" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-foreground">{item.description}</p>
                    {item.status === "pending" && (
                      <Badge variant="warning" className="text-xs">Pending</Badge>
                    )}
                    {item.status === "failed" && (
                      <Badge variant="destructive" className="text-xs">Failed</Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{item.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p
                  className={cn(
                    "font-semibold",
                    item.type === "credit" ? "text-success" : "text-foreground"
                  )}
                >
                  {item.type === "credit" ? "+" : "-"}{formatCurrency(item.amount)}
                </p>
                <p className="text-xs text-muted-foreground">Bal: {formatCurrency(item.balance)}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
