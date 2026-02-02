import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Printer, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Transaction {
  id: string;
  type: string;
  customer: string;
  amount: number;
  commission: number;
  status: "success" | "pending" | "failed";
  date: string;
  operator?: string;
}

interface TransactionTableProps {
  transactions: Transaction[];
  itemsPerPage?: number;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export function TransactionTable({ transactions, itemsPerPage = 10 }: TransactionTableProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(transactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTransactions = transactions.slice(startIndex, startIndex + itemsPerPage);

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
  };

  const getPageNumbers = () => {
    const pages: number[] = [];
    const maxVisiblePages = 3;

    let startPage = Math.max(1, currentPage - 1);
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  };

  return (
    <div>
      {/* Mobile Card Layout */}
      <div className="sm:hidden space-y-3">
        {paginatedTransactions.map((txn) => (
          <div key={txn.id} className="bg-card rounded-xl border border-border p-3">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground text-sm">{txn.type}</p>
                <p className="text-xs text-muted-foreground truncate">{txn.customer}</p>
              </div>
              <Badge variant={txn.status} className="text-[10px] px-1.5 py-0.5 ml-2">
                {txn.status.charAt(0).toUpperCase() + txn.status.slice(1)}
              </Badge>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border">
              <div>
                <p className="text-xs text-muted-foreground font-mono">{txn.id}</p>
                <p className="text-[10px] text-muted-foreground">{txn.date}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-sm">{txn.amount > 0 ? formatCurrency(txn.amount) : "—"}</p>
                <p className="text-xs text-success">+{formatCurrency(txn.commission)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table Layout */}
      <div className="hidden sm:block bg-card rounded-xl border border-border overflow-hidden">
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
              {paginatedTransactions.map((txn) => (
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
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-0 sm:px-4 py-3 mt-3 sm:mt-0 sm:border-t border-border">
        <p className="text-xs sm:text-sm text-muted-foreground order-2 sm:order-1">
          Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, transactions.length)} of {transactions.length}
        </p>
        <div className="flex items-center gap-1 sm:gap-2 order-1 sm:order-2">
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={handlePrevPage}
            className="h-8 w-8 p-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          {getPageNumbers().map((page) => (
            <Button
              key={page}
              variant="outline"
              size="sm"
              onClick={() => handlePageClick(page)}
              className={cn(
                "h-8 w-8 p-0 text-xs",
                currentPage === page && "bg-primary text-primary-foreground"
              )}
            >
              {page}
            </Button>
          ))}
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={handleNextPage}
            className="h-8 w-8 p-0"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
