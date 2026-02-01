import { MainLayout } from "@/components/layout/MainLayout";
import { ServiceCard } from "@/components/dashboard/ServiceCard";
import { ChevronRight, Zap, Droplets, Flame, Wifi } from "lucide-react";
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
];

export default function UtilityServices() {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground">Bill Payments</span>
        </nav>

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-accent/10 rounded-2xl">
            <Zap className="w-8 h-8 text-accent" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Bill Payments</h1>
            <p className="text-muted-foreground">Electricity, Water, Gas & Broadband bills</p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
          <div className="grid sm:grid-cols-4 gap-4 text-sm">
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
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
