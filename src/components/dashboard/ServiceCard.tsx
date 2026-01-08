import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  icon: LucideIcon;
  label: string;
  description?: string;
  path: string;
  variant?: "default" | "compact";
}

export function ServiceCard({ 
  icon: Icon, 
  label, 
  description, 
  path,
  variant = "default" 
}: ServiceCardProps) {
  if (variant === "compact") {
    return (
      <Link to={path} className="quick-action group">
        <div className="service-icon group-hover:scale-110 transition-transform">
          <Icon className="w-6 h-6" />
        </div>
        <span className="text-sm font-medium text-foreground">{label}</span>
      </Link>
    );
  }

  return (
    <Link to={path} className="service-card group block">
      <div className="flex items-start gap-4">
        <div className="service-icon group-hover:scale-105 transition-transform">
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
            {label}
          </h3>
          {description && (
            <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
              {description}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
