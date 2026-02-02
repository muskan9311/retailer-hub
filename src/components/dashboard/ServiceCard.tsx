import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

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
      <Link to={path} className="flex flex-col items-center gap-1.5 sm:gap-2 p-2 sm:p-3 rounded-xl bg-card border border-border hover:border-accent/40 hover:-translate-y-0.5 transition-all group">
        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-accent bg-accent/10 group-hover:scale-105 transition-transform">
          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
        <span className="text-[10px] sm:text-xs font-medium text-foreground text-center leading-tight line-clamp-2">{label}</span>
      </Link>
    );
  }

  return (
    <Link to={path} className="bg-card rounded-xl border border-border p-3 sm:p-4 hover:border-accent/40 hover:-translate-y-0.5 transition-all group block">
      {/* Mobile: Vertical layout */}
      <div className="sm:hidden flex flex-col items-center text-center gap-2">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-accent bg-accent/10 group-hover:scale-105 transition-transform">
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors text-xs leading-tight">
            {label}
          </h3>
          {description && (
            <p className="text-[10px] text-muted-foreground mt-0.5 line-clamp-1">
              {description}
            </p>
          )}
        </div>
      </div>
      {/* Desktop: Horizontal layout */}
      <div className="hidden sm:flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-accent bg-accent/10 group-hover:scale-105 transition-transform flex-shrink-0">
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors text-base leading-tight">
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
