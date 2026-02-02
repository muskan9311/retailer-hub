import { MainLayout } from "@/components/layout/MainLayout";
import { ServiceCard } from "@/components/dashboard/ServiceCard";
import { 
  CreditCard, 
  Smartphone, 
  Zap, 
  Train, 
  Shield, 
  Building2,
  Fingerprint,
  Send,
  Building,
  Phone,
  Tv,
  Car,
  Droplets,
  Flame,
  Wifi,
  Bus,
  FileText,
  Heart
} from "lucide-react";

const serviceCategories = [
  {
    title: "Banking Services",
    icon: CreditCard,
    services: [
      { icon: Fingerprint, label: "AEPS (Aadhaar Pay)", description: "Cash withdrawal & balance enquiry", path: "/services/banking/aeps" },
      { icon: Send, label: "Money Transfer (DMT)", description: "Instant money transfer to any bank", path: "/services/banking/dmt" },
      { icon: Building, label: "Micro ATM", description: "Card-based transactions", path: "/services/banking/micro-atm" },
    ]
  },
  {
    title: "Recharge",
    icon: Smartphone,
    services: [
      { icon: Phone, label: "Mobile Prepaid", description: "Recharge any prepaid number", path: "/services/recharge/mobile" },
      { icon: Smartphone, label: "Mobile Postpaid", description: "Pay postpaid bills", path: "/services/recharge/postpaid" },
      { icon: Tv, label: "DTH Recharge", description: "Tata Play, Airtel, Dish TV", path: "/services/recharge/dth" },
      { icon: Car, label: "FASTag Recharge", description: "All FASTag providers", path: "/services/recharge/fastag" },
    ]
  },
  {
    title: "Utility Bills",
    icon: Zap,
    services: [
      { icon: Zap, label: "Electricity Bill", description: "All state electricity boards", path: "/services/utilities/electricity" },
      { icon: Droplets, label: "Water Bill", description: "Municipal water bills", path: "/services/utilities/water" },
      { icon: Flame, label: "Gas Bill", description: "Piped gas & LPG booking", path: "/services/utilities/gas" },
      { icon: Wifi, label: "Broadband", description: "Internet & landline bills", path: "/services/utilities/broadband" },
    ]
  },
  {
    title: "Travel",
    icon: Train,
    services: [
      { icon: Train, label: "IRCTC Booking", description: "Train tickets & IRCTC services", path: "/services/travel/irctc" },
      { icon: Bus, label: "Bus Booking", description: "State & private bus tickets", path: "/services/travel/bus" },
    ]
  },
  {
    title: "Insurance",
    icon: Shield,
    services: [
      { icon: Heart, label: "Life Insurance", description: "LIC & private life insurance", path: "/services/insurance/life" },
      { icon: Car, label: "Vehicle Insurance", description: "Bike & car insurance renewal", path: "/services/insurance/vehicle" },
    ]
  },
  {
    title: "E-Governance",
    icon: Building2,
    services: [
      { icon: FileText, label: "PAN Card", description: "New PAN & corrections", path: "/services/egov/pan" },
      { icon: Fingerprint, label: "Aadhaar Services", description: "Aadhaar update & print", path: "/services/egov/aadhaar" },
    ]
  },
];

export default function Services() {
  return (
    <MainLayout>
      <div className="w-full max-w-7xl mx-auto">
        <div className="mb-4 sm:mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-foreground">All Services</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Choose a service to get started</p>
        </div>

        <div className="space-y-5 sm:space-y-8">
          {serviceCategories.map((category) => (
            <section key={category.title} className="animate-fade-in">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <category.icon className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                <h2 className="text-base sm:text-lg font-semibold text-foreground">{category.title}</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-4">
                {category.services.map((service) => (
                  <ServiceCard
                    key={service.path}
                    icon={service.icon}
                    label={service.label}
                    description={service.description}
                    path={service.path}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
