import { MainLayout } from "@/components/layout/MainLayout";
import { ServiceCard } from "@/components/dashboard/ServiceCard";
import { ChevronRight, CreditCard, Fingerprint, Send, Building } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Fingerprint,
    label: "AEPS (Aadhaar Pay)",
    description: "Cash withdrawal & balance enquiry using Aadhaar",
    path: "/services/banking/aeps",
  },
  {
    icon: Send,
    label: "Money Transfer (DMT)",
    description: "Instant money transfer to any bank account",
    path: "/services/banking/dmt",
  },
  {
    icon: Building,
    label: "Micro ATM",
    description: "Card-based cash withdrawal & balance check",
    path: "/services/banking/micro-atm",
  },
];

export default function BankingServices() {
  return (
    <MainLayout>
      <div className="w-full max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground">Banking</span>
        </nav>

        {/* Header */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-2.5 sm:p-3 bg-accent/10 rounded-xl sm:rounded-2xl">
            <CreditCard className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">Banking Services</h1>
            <p className="text-sm sm:text-base text-muted-foreground">AEPS, Money Transfer & Micro ATM</p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4">
          {services.map((service) => (
            <ServiceCard
              key={service.path}
              icon={service.icon}
              label={service.label}
              description={service.description}
              path={service.path}
            />
          ))}
        </div>

        {/* Info Card */}
        <div className="p-3 sm:p-4 bg-muted/50 rounded-xl">
          <h3 className="font-semibold text-sm sm:text-base mb-2">Commission Rates</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 text-xs sm:text-sm">
            <div>
              <p className="text-muted-foreground">AEPS Withdrawal</p>
              <p className="font-medium text-success">0.50% per txn</p>
            </div>
            <div>
              <p className="text-muted-foreground">Money Transfer</p>
              <p className="font-medium text-success">₹10-30 per txn</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-muted-foreground">Micro ATM</p>
              <p className="font-medium text-success">0.50% per txn</p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
