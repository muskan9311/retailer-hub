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
    <section className="animate-fade-in">
      <h2 className="text-lg font-semibold text-foreground mb-4">Quick Links</h2>
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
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
