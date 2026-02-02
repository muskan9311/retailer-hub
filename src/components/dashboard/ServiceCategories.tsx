import { 
  CreditCard, 
  Smartphone, 
  Zap, 
  Train, 
  Shield, 
  Building2 
} from "lucide-react";
import { ServiceCard } from "./ServiceCard";

const categories = [
  { 
    icon: CreditCard, 
    label: "Banking Services", 
    description: "AEPS, Money Transfer, Micro ATM",
    path: "/services/banking" 
  },
  { 
    icon: Smartphone, 
    label: "Recharge", 
    description: "Mobile, DTH, FASTag",
    path: "/services/recharge" 
  },
  { 
    icon: Zap, 
    label: "Bill Payments", 
    description: "Electricity, Water, Gas, Broadband",
    path: "/services/utilities" 
  },
  { 
    icon: Train, 
    label: "Travel", 
    description: "IRCTC, Bus Booking",
    path: "/services/travel" 
  },
  { 
    icon: Shield, 
    label: "Insurance", 
    description: "Life, Vehicle, Health Insurance",
    path: "/services/insurance" 
  },
  { 
    icon: Building2, 
    label: "E-Governance", 
    description: "PAN Card, Aadhaar Services",
    path: "/services/egov" 
  },
];

export function ServiceCategories() {
  return (
    <section className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
      <h2 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4">All Services</h2>
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4">
        {categories.map((category) => (
          <ServiceCard
            key={category.path}
            icon={category.icon}
            label={category.label}
            description={category.description}
            path={category.path}
          />
        ))}
      </div>
    </section>
  );
}
