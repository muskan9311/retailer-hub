import { 
  Smartphone, 
  CreditCard, 
  Zap, 
  Send, 
  Tv 
} from "lucide-react";
import { ServiceCard } from "./ServiceCard";

const quickLinks = [
  { icon: Smartphone, label: "Mobile Recharge", path: "/services/recharge/mobile" },
  { icon: CreditCard, label: "AEPS", path: "/services/banking/aeps" },
  { icon: Zap, label: "Electricity", path: "/services/utilities/electricity" },
  { icon: Send, label: "Money Transfer", path: "/services/banking/dmt" },
  { icon: Tv, label: "DTH Recharge", path: "/services/recharge/dth" },
];

export function QuickLinks() {
  return (
    <section className="animate-fade-in overflow-hidden">
      <h2 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4">Quick Links</h2>
      {/* Grid on mobile - 5 items in row */}
      <div className="grid grid-cols-5 gap-1 sm:gap-3">
        {quickLinks.map((link) => (
          <ServiceCard
            key={link.path}
            icon={link.icon}
            label={link.label}
            path={link.path}
            variant="compact"
          />
        ))}
      </div>
    </section>
  );
}
