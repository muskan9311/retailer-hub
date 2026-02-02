import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Calendar, Download } from "lucide-react";
import {
  ReportSummary,
  ReportFilters,
  TransactionTable,
  Transaction,
} from "@/components/reports";

const transactions: Transaction[] = [
  { id: "TXN001240", type: "Mobile Recharge", customer: "9876543210", amount: 299, commission: 4.5, status: "success", date: "2024-01-08 15:45", operator: "Jio" },
  { id: "TXN001239", type: "AEPS Withdrawal", customer: "XXXX-XXXX-5678", amount: 10000, commission: 30.0, status: "success", date: "2024-01-08 15:30", operator: "SBI" },
  { id: "TXN001238", type: "Electricity Bill", customer: "WBSEDCL-123456", amount: 2500, commission: 12.5, status: "pending", date: "2024-01-08 15:15", operator: "WBSEDCL" },
  { id: "TXN001237", type: "Money Transfer", customer: "HDFC - 4521", amount: 15000, commission: 37.5, status: "success", date: "2024-01-08 15:00", operator: "HDFC" },
  { id: "TXN001236", type: "DTH Recharge", customer: "Tata Play", amount: 399, commission: 8.0, status: "failed", date: "2024-01-08 14:45", operator: "Tata Play" },
  { id: "TXN001235", type: "Mobile Recharge", customer: "8765432109", amount: 199, commission: 3.0, status: "success", date: "2024-01-08 14:30", operator: "Airtel" },
  { id: "TXN001234", type: "FASTag Recharge", customer: "ICICI FASTag", amount: 500, commission: 7.5, status: "success", date: "2024-01-08 14:15", operator: "ICICI" },
  { id: "TXN001233", type: "Water Bill", customer: "KMC-789012", amount: 850, commission: 4.25, status: "success", date: "2024-01-08 14:00", operator: "KMC" },
  { id: "TXN001232", type: "Gas Bill", customer: "IGL-456789", amount: 1200, commission: 6.0, status: "pending", date: "2024-01-08 13:45", operator: "IGL" },
  { id: "TXN001231", type: "AEPS Balance", customer: "XXXX-XXXX-9012", amount: 0, commission: 2.0, status: "success", date: "2024-01-08 13:30", operator: "PNB" },
];

export default function Reports() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedService, setSelectedService] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const filteredTransactions = transactions.filter((txn) => {
    const matchesSearch =
      txn.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      txn.customer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesService = selectedService === "All" || txn.type.includes(selectedService);
    const matchesStatus = selectedStatus === "All" || txn.status === selectedStatus.toLowerCase();
    return matchesSearch && matchesService && matchesStatus;
  });

  const successfulTransactions = filteredTransactions.filter((t) => t.status === "success");
  const totalCommission = successfulTransactions.reduce((sum, t) => sum + t.commission, 0);
  const totalVolume = successfulTransactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <MainLayout>
      <div className="w-full max-w-7xl mx-auto space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">Transaction Reports</h1>
            <p className="text-sm sm:text-base text-muted-foreground">View and export your transaction history</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="text-xs sm:text-sm h-8 sm:h-9">
              <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              Today
            </Button>
            <Button variant="outline" size="sm" className="text-xs sm:text-sm h-8 sm:h-9">
              <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <ReportSummary
          totalTransactions={filteredTransactions.length}
          successCount={successfulTransactions.length}
          totalVolume={totalVolume}
          totalCommission={totalCommission}
        />

        {/* Filters */}
        <ReportFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
        />

        {/* Transactions Table */}
        <TransactionTable transactions={filteredTransactions} />
      </div>
    </MainLayout>
  );
}
