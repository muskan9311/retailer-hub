import { MainLayout } from "@/components/layout/MainLayout";
import { ServiceCard } from "@/components/dashboard/ServiceCard";
import { ChevronRight, Train, Bus } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Train,
    label: "IRCTC Booking",
    description: "Book train tickets & IRCTC services",
    path: "/services/travel/irctc",
  },
  {
    icon: Bus,
    label: "Bus Booking",
    description: "State & private bus tickets across India",
    path: "/services/travel/bus",
  },
];

export default function TravelServices() {
  return (
    <MainLayout>
      <div className="w-full max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground">Travel</span>
        </nav>

        {/* Header */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-2.5 sm:p-3 bg-accent/10 rounded-xl sm:rounded-2xl">
            <Train className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">Travel Services</h1>
            <p className="text-sm sm:text-base text-muted-foreground">Train & bus ticket booking</p>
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
              <p className="text-muted-foreground">IRCTC Train Booking</p>
              <p className="font-medium text-success">1% on ticket fare</p>
            </div>
            <div>
              <p className="text-muted-foreground">Bus Booking</p>
              <p className="font-medium text-success">2% on ticket fare</p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="p-3 sm:p-4 bg-card border border-border rounded-xl">
            <h4 className="font-medium text-sm sm:text-base mb-2">IRCTC Features</h4>
            <ul className="text-xs sm:text-sm text-muted-foreground space-y-1">
              <li>• All train classes (1A, 2A, 3A, SL)</li>
              <li>• Tatkal & Premium Tatkal booking</li>
              <li>• PNR status check</li>
              <li>• Train running status</li>
            </ul>
          </div>
          <div className="p-3 sm:p-4 bg-card border border-border rounded-xl">
            <h4 className="font-medium text-sm sm:text-base mb-2">Bus Features</h4>
            <ul className="text-xs sm:text-sm text-muted-foreground space-y-1">
              <li>• State transport & private operators</li>
              <li>• Sleeper, Semi-sleeper & Seater</li>
              <li>• Live seat selection</li>
              <li>• Free cancellation on select buses</li>
            </ul>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
