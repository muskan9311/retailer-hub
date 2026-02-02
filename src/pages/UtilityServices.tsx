import { MainLayout } from "@/components/layout/MainLayout";
import { ServiceCard } from "@/components/dashboard/ServiceCard";
import { ChevronRight, Zap, Droplets, Flame, Wifi, Fuel, CreditCard } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Zap,
    label: "Electricity Bill",
    description: "Pay electricity bills for all state boards",
    path: "/services/utilities/electricity",
  },
  {
    icon: Droplets,
    label: "Water Bill",
    description: "Municipal water bill payments",
    path: "/services/utilities/water",
  },
  {
    icon: Flame,
    label: "Gas Bill",
    description: "Piped gas bill & LPG cylinder booking",
    path: "/services/utilities/gas",
  },
  {
    icon: Wifi,
    label: "Broadband & Landline",
    description: "Internet & landline bill payments",
    path: "/services/utilities/broadband",
  },
  {
    icon: Fuel,
    label: "LPG Gas Booking",
    description: "Book LPG cylinders - Indane, HP, Bharat Gas",
    path: "/services/utilities/lpg",
  },
  {
    icon: CreditCard,
    label: "Credit Card Bill",
    description: "Pay credit card bills for all major banks",
    path: "/services/utilities/credit-card",
  },
];

export default function UtilityServices() {
  return (
    <MainLayout>
      <div className="w-full max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground">Bill Payments</span>
        </nav>

        {/* Header */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-2.5 sm:p-3 bg-accent/10 rounded-xl sm:rounded-2xl">
            <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">Bill Payments</h1>
            <p className="text-sm sm:text-base text-muted-foreground">Electricity, Water, Gas & more</p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4">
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
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 text-xs sm:text-sm">
            <div>
              <p className="text-muted-foreground">Electricity</p>
              <p className="font-medium text-success">0.3% commission</p>
            </div>
            <div>
              <p className="text-muted-foreground">Water</p>
              <p className="font-medium text-success">0.2% commission</p>
            </div>
            <div>
              <p className="text-muted-foreground">Gas</p>
              <p className="font-medium text-success">0.2% commission</p>
            </div>
            <div>
              <p className="text-muted-foreground">Broadband</p>
              <p className="font-medium text-success">1% commission</p>
            </div>
            <div>
              <p className="text-muted-foreground">LPG Booking</p>
              <p className="font-medium text-success">₹10 per cylinder</p>
            </div>
            <div>
              <p className="text-muted-foreground">Credit Card</p>
              <p className="font-medium text-success">0.5% commission</p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
