import { MainLayout } from "@/components/layout/MainLayout";
import { ServiceCard } from "@/components/dashboard/ServiceCard";
import { ChevronRight, Smartphone, Phone, Tv, Car } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Phone,
    label: "Mobile Prepaid",
    description: "Recharge any prepaid mobile number instantly",
    path: "/services/recharge/mobile",
  },
  {
    icon: Smartphone,
    label: "Mobile Postpaid",
    description: "Pay postpaid mobile bills for all operators",
    path: "/services/recharge/postpaid",
  },
  {
    icon: Tv,
    label: "DTH Recharge",
    description: "Tata Play, Airtel, Dish TV & more",
    path: "/services/recharge/dth",
  },
  {
    icon: Car,
    label: "FASTag Recharge",
    description: "Recharge toll FASTag for all banks",
    path: "/services/recharge/fastag",
  },
];

export default function RechargeServices() {
  return (
    <MainLayout>
      <div className="w-full max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground">Recharge</span>
        </nav>

        {/* Header */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-2.5 sm:p-3 bg-accent/10 rounded-xl sm:rounded-2xl">
            <Smartphone className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">Recharge Services</h1>
            <p className="text-sm sm:text-base text-muted-foreground">Mobile, DTH & FASTag recharge</p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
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
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm">
            <div>
              <p className="text-muted-foreground">Mobile Prepaid</p>
              <p className="font-medium text-success">1.5% commission</p>
            </div>
            <div>
              <p className="text-muted-foreground">Mobile Postpaid</p>
              <p className="font-medium text-success">1% commission</p>
            </div>
            <div>
              <p className="text-muted-foreground">DTH Recharge</p>
              <p className="font-medium text-success">2% commission</p>
            </div>
            <div>
              <p className="text-muted-foreground">FASTag</p>
              <p className="font-medium text-success">1% commission</p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
