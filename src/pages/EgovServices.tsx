import { MainLayout } from "@/components/layout/MainLayout";
import { ServiceCard } from "@/components/dashboard/ServiceCard";
import { ChevronRight, Building2, FileText, Fingerprint } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: FileText,
    label: "PAN Card",
    description: "New PAN card, corrections & reprint",
    path: "/services/egov/pan",
  },
  {
    icon: Fingerprint,
    label: "Aadhaar Services",
    description: "Aadhaar print, update & corrections",
    path: "/services/egov/aadhaar",
  },
];

export default function EgovServices() {
  return (
    <MainLayout>
      <div className="w-full max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground">E-Governance</span>
        </nav>

        {/* Header */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-2.5 sm:p-3 bg-accent/10 rounded-xl sm:rounded-2xl">
            <Building2 className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">E-Governance Services</h1>
            <p className="text-sm sm:text-base text-muted-foreground">PAN Card & Aadhaar services</p>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
            <div>
              <p className="text-muted-foreground">PAN Card Services</p>
              <p className="font-medium text-success">15% commission (₹16 per application)</p>
            </div>
            <div>
              <p className="text-muted-foreground">Aadhaar Services</p>
              <p className="font-medium text-success">20% commission (₹10 per service)</p>
            </div>
          </div>
        </div>

        {/* Service Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="p-3 sm:p-4 bg-card border border-border rounded-xl">
            <h4 className="font-medium text-sm sm:text-base mb-2 sm:mb-3">PAN Card Services</h4>
            <ul className="text-xs sm:text-sm text-muted-foreground space-y-1.5 sm:space-y-2">
              <li className="flex justify-between">
                <span>New PAN Card</span>
                <span className="font-medium text-foreground">₹107</span>
              </li>
              <li className="flex justify-between">
                <span>PAN Correction</span>
                <span className="font-medium text-foreground">₹107</span>
              </li>
              <li className="flex justify-between">
                <span>PAN Reprint</span>
                <span className="font-medium text-foreground">₹50</span>
              </li>
            </ul>
            <p className="text-[10px] sm:text-xs text-muted-foreground mt-2 sm:mt-3">Processing time: 15-20 working days</p>
          </div>
          <div className="p-3 sm:p-4 bg-card border border-border rounded-xl">
            <h4 className="font-medium text-sm sm:text-base mb-2 sm:mb-3">Aadhaar Services</h4>
            <ul className="text-xs sm:text-sm text-muted-foreground space-y-1.5 sm:space-y-2">
              <li className="flex justify-between">
                <span>PVC Aadhaar Print</span>
                <span className="font-medium text-foreground">₹50</span>
              </li>
              <li className="flex justify-between">
                <span>Aadhaar Update</span>
                <span className="font-medium text-foreground">₹50</span>
              </li>
              <li className="flex justify-between">
                <span>Mobile Update</span>
                <span className="font-medium text-foreground">₹50</span>
              </li>
            </ul>
            <p className="text-[10px] sm:text-xs text-muted-foreground mt-2 sm:mt-3">Updates reflect within 90 days</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
