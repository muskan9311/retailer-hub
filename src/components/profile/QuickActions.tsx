import { LucideIcon, FileText, ChevronRight } from "lucide-react";

interface QuickAction {
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
  href?: string;
}

interface QuickActionsProps {
  title?: string;
  actions: QuickAction[];
}

export function QuickActions({ title = "Documents & Support", actions }: QuickActionsProps) {
  return (
    <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
      <h2 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4 flex items-center gap-2">
        <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
        {title}
      </h2>

      <div className="space-y-1.5 sm:space-y-2">
        {actions.map((action, index) => {
          const ActionIcon = action.icon;
          const Component = action.href ? "a" : "button";

          return (
            <Component
              key={index}
              href={action.href}
              onClick={action.onClick}
              className="w-full flex items-center justify-between p-2.5 sm:p-3 rounded-lg sm:rounded-xl hover:bg-muted/50 transition-colors text-left"
            >
              <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                <ActionIcon className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground flex-shrink-0" />
                <span className="font-medium text-foreground text-sm sm:text-base truncate">{action.label}</span>
              </div>
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground flex-shrink-0" />
            </Component>
          );
        })}
      </div>
    </div>
  );
}
