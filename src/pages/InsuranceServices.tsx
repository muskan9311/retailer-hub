import { MainLayout } from "@/components/layout/MainLayout";
import { ServiceCard } from "@/components/dashboard/ServiceCard";
import { ChevronRight, Shield, Heart, Car } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Heart,
    label: "Life Insurance",
    description: "LIC & private life insurance premium payment",
    path: "/services/insurance/life",
  },
  {
    icon: Car,
    label: "Vehicle Insurance",
    description: "Bike & car insurance renewal",
    path: "/services/insurance/vehicle",
  },
];

export default function InsuranceServices() {
  return (
    <MainLayout>
      <div className="w-full max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground">Insurance</span>
        </nav>

        {/* Header */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-2.5 sm:p-3 bg-accent/10 rounded-xl sm:rounded-2xl">
            <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">Insurance Services</h1>
            <p className="text-sm sm:text-base text-muted-foreground">Life & vehicle insurance premium payments</p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 gap-2 sm:gap-4">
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
          <div className="grid grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
            <div>
              <p className="text-muted-foreground">Life Insurance Premium</p>
              <p className="font-medium text-success">0.5% commission</p>
            </div>
            <div>
              <p className="text-muted-foreground">Vehicle Insurance Renewal</p>
              <p className="font-medium text-success">2.5% commission</p>
            </div>
          </div>
        </div>

        {/* Supported Insurers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="p-3 sm:p-4 bg-card border border-border rounded-xl">
            <h4 className="font-medium text-sm sm:text-base mb-2 sm:mb-3">Life Insurance Partners</h4>
            <div className="flex flex-wrap gap-1.5 sm:gap-2 text-[10px] sm:text-xs">
              {["LIC", "HDFC Life", "ICICI Prudential", "SBI Life", "Max Life", "Bajaj Allianz"].map((name) => (
                <span key={name} className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-muted rounded">{name}</span>
              ))}
            </div>
          </div>
          <div className="p-3 sm:p-4 bg-card border border-border rounded-xl">
            <h4 className="font-medium text-sm sm:text-base mb-2 sm:mb-3">Vehicle Insurance Partners</h4>
            <div className="flex flex-wrap gap-1.5 sm:gap-2 text-[10px] sm:text-xs">
              {["ICICI Lombard", "HDFC Ergo", "Bajaj Allianz", "New India", "Tata AIG", "Reliance"].map((name) => (
                <span key={name} className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-muted rounded">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
