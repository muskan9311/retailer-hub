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
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground">Banking Services</span>
        </nav>

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-accent/10 rounded-2xl">
            <CreditCard className="w-8 h-8 text-accent" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Banking Services</h1>
            <p className="text-muted-foreground">AEPS, Money Transfer & Micro ATM services</p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
        <div className="mt-8 p-4 bg-muted/50 rounded-xl">
          <h3 className="font-semibold mb-2">Commission Rates</h3>
          <div className="grid sm:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">AEPS Withdrawal</p>
              <p className="font-medium text-success">0.50% per transaction</p>
            </div>
            <div>
              <p className="text-muted-foreground">Money Transfer</p>
              <p className="font-medium text-success">₹10-30 per transaction</p>
            </div>
            <div>
              <p className="text-muted-foreground">Micro ATM</p>
              <p className="font-medium text-success">0.50% per transaction</p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
