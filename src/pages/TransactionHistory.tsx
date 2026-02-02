import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  History,
  Search,
  Filter,
  Download,
  ChevronDown,
  ChevronUp,
  Smartphone,
  Tv,
  Zap,
  Car,
  Wifi,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type TransactionType = "recharge" | "bill" | "transfer" | "commission" | "refund";
type TransactionStatus = "success" | "pending" | "failed";

interface Transaction {
  id: string;
  type: TransactionType;
  service: string;
  description: string;
  amount: number;
  commission?: number;
  status: TransactionStatus;
  timestamp: string;
  date: string;
  customerInfo?: string;
}

const mockTransactions: Transaction[] = [
  {
    id: "TXN001234567",
    type: "recharge",
    service: "Mobile Recharge",
    description: "Jio Prepaid - 9876543210",
    amount: 299,
    commission: 4.48,
    status: "success",
    timestamp: "10:45 AM",
    date: "Today",
    customerInfo: "Amit Kumar",
  },
  {
    id: "TXN001234566",
    type: "bill",
    service: "Electricity",
    description: "MSEDCL - 123456789012",
    amount: 1250,
    commission: 12.50,
    status: "success",
    timestamp: "09:30 AM",
    date: "Today",
    customerInfo: "Priya Sharma",
  },
  {
    id: "TXN001234565",
    type: "recharge",
    service: "DTH Recharge",
    description: "Tata Play - 1234567890",
    amount: 349,
    commission: 6.98,
    status: "pending",
    timestamp: "09:15 AM",
    date: "Today",
    customerInfo: "Rahul Verma",
  },
  {
    id: "TXN001234564",
    type: "transfer",
    service: "Money Transfer",
    description: "Bank Transfer - HDFC",
    amount: 5000,
    commission: 10.00,
    status: "success",
    timestamp: "Yesterday",
    date: "Yesterday",
    customerInfo: "Suresh Patel",
  },
  {
    id: "TXN001234563",
    type: "recharge",
    service: "FASTag",
    description: "ICICI FASTag - MH12AB1234",
    amount: 1000,
    commission: 10.00,
    status: "success",
    timestamp: "Yesterday",
    date: "Yesterday",
    customerInfo: "Vikram Singh",
  },
  {
    id: "TXN001234562",
    type: "bill",
    service: "Broadband",
    description: "Jio Fiber - ACC123456",
    amount: 999,
    commission: 9.99,
    status: "failed",
    timestamp: "Yesterday",
    date: "Yesterday",
    customerInfo: "Neha Gupta",
  },
  {
    id: "TXN001234561",
    type: "refund",
    service: "Refund",
    description: "Failed DTH Recharge Refund",
    amount: 299,
    status: "success",
    timestamp: "2 days ago",
    date: "28 Jan 2025",
  },
  {
    id: "TXN001234560",
    type: "commission",
    service: "Commission Payout",
    description: "Daily commission credited",
    amount: 1250,
    status: "success",
    timestamp: "2 days ago",
    date: "28 Jan 2025",
  },
];

const getServiceIcon = (service: string) => {
  if (service.includes("Mobile")) return Smartphone;
  if (service.includes("DTH")) return Tv;
  if (service.includes("Electricity")) return Zap;
  if (service.includes("FASTag")) return Car;
  if (service.includes("Broadband")) return Wifi;
  if (service.includes("Transfer")) return ArrowUpRight;
  if (service.includes("Commission") || service.includes("Refund")) return ArrowDownRight;
  return CreditCard;
};

const getStatusBadge = (status: TransactionStatus) => {
  switch (status) {
    case "success":
      return <Badge variant="success">Success</Badge>;
    case "pending":
      return <Badge variant="pending">Pending</Badge>;
    case "failed":
      return <Badge variant="failed">Failed</Badge>;
  }
};

export default function TransactionHistory() {
  const [transactions] = useState(mockTransactions);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [expandedTxn, setExpandedTxn] = useState<string | null>(null);

  const filteredTransactions = transactions.filter((txn) => {
    const matchesSearch =
      txn.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      txn.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      txn.service.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === "all" || txn.type === filterType;
    const matchesStatus = filterStatus === "all" || txn.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const totalAmount = filteredTransactions
    .filter((t) => t.type !== "commission" && t.type !== "refund" && t.status === "success")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalCommission = filteredTransactions
    .filter((t) => t.status === "success" && t.commission)
    .reduce((sum, t) => sum + (t.commission || 0), 0);

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/10 rounded-xl">
              <History className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Transaction History</h1>
              <p className="text-muted-foreground">View all your past transactions</p>
            </div>
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-sm text-muted-foreground">Total Transactions</p>
            <p className="text-2xl font-bold text-foreground">{filteredTransactions.length}</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-sm text-muted-foreground">Total Volume</p>
            <p className="text-2xl font-bold text-foreground">₹{totalAmount.toLocaleString()}</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-sm text-muted-foreground">Commission Earned</p>
            <p className="text-2xl font-bold text-success">₹{totalCommission.toFixed(2)}</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <p className="text-sm text-muted-foreground">Success Rate</p>
            <p className="text-2xl font-bold text-foreground">
              {Math.round(
                (filteredTransactions.filter((t) => t.status === "success").length /
                  filteredTransactions.length) *
                  100
              )}%
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by ID, service, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-40">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="recharge">Recharge</SelectItem>
                <SelectItem value="bill">Bill Payment</SelectItem>
                <SelectItem value="transfer">Transfer</SelectItem>
                <SelectItem value="commission">Commission</SelectItem>
                <SelectItem value="refund">Refund</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-36">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Transactions List */}
        <div className="space-y-3">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((txn) => {
              const Icon = getServiceIcon(txn.service);
              const isExpanded = expandedTxn === txn.id;
              const isCredit = txn.type === "commission" || txn.type === "refund";

              return (
                <div
                  key={txn.id}
                  className="bg-card rounded-xl border border-border overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedTxn(isExpanded ? null : txn.id)}
                    className="w-full flex items-center justify-between p-4 hover:bg-muted/30 transition-colors text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={cn(
                          "p-2 rounded-xl",
                          isCredit ? "bg-success/10" : "bg-accent/10"
                        )}
                      >
                        <Icon
                          className={cn(
                            "w-5 h-5",
                            isCredit ? "text-success" : "text-accent"
                          )}
                        />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{txn.service}</p>
                        <p className="text-sm text-muted-foreground">{txn.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p
                          className={cn(
                            "font-bold",
                            isCredit ? "text-success" : "text-foreground"
                          )}
                        >
                          {isCredit ? "+" : "-"}₹{txn.amount.toLocaleString()}
                        </p>
                        <p className="text-xs text-muted-foreground">{txn.timestamp}</p>
                      </div>
                      {getStatusBadge(txn.status)}
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 border-t border-border pt-4 bg-muted/20">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Transaction ID</p>
                          <p className="font-mono font-medium">{txn.id}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Date</p>
                          <p className="font-medium flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {txn.date}
                          </p>
                        </div>
                        {txn.customerInfo && (
                          <div>
                            <p className="text-muted-foreground">Customer</p>
                            <p className="font-medium">{txn.customerInfo}</p>
                          </div>
                        )}
                        {txn.commission && (
                          <div>
                            <p className="text-muted-foreground">Commission</p>
                            <p className="font-medium text-success">+₹{txn.commission.toFixed(2)}</p>
                          </div>
                        )}
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                        <Button variant="outline" size="sm">
                          Download Receipt
                        </Button>
                        {txn.status === "failed" && (
                          <Button variant="outline" size="sm" className="text-accent">
                            Retry
                          </Button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 bg-card rounded-xl border border-border">
              <History className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No transactions found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </div>

        {/* Load More */}
        {filteredTransactions.length > 0 && (
          <div className="text-center">
            <Button variant="outline">Load More Transactions</Button>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
