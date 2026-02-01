import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

const serviceTypes = ["All", "Mobile Recharge", "AEPS", "Money Transfer", "Bill Payment", "DTH"];
const statusFilters = ["All", "Success", "Pending", "Failed"];

interface ReportFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedService: string;
  onServiceChange: (value: string) => void;
  selectedStatus: string;
  onStatusChange: (value: string) => void;
}

export function ReportFilters({
  searchQuery,
  onSearchChange,
  selectedService,
  onServiceChange,
  selectedStatus,
  onStatusChange,
}: ReportFiltersProps) {
  return (
    <div className="bg-card rounded-xl border border-border p-4">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by Transaction ID or Customer..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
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
              onClick={() => onServiceChange(type)}
              className={cn(selectedService === type && "bg-accent hover:bg-accent/90")}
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
              onClick={() => onStatusChange(status)}
              className={cn(selectedStatus === status && "bg-primary")}
            >
              {status}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
