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
    <div className="bg-card rounded-2xl border border-border p-6">
      <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
        <FileText className="w-5 h-5 text-accent" />
        {title}
      </h2>

      <div className="space-y-2">
        {actions.map((action, index) => {
          const ActionIcon = action.icon;
          const Component = action.href ? "a" : "button";

          return (
            <Component
              key={index}
              href={action.href}
              onClick={action.onClick}
              className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <ActionIcon className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium text-foreground">{action.label}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Component>
          );
        })}
      </div>
    </div>
  );
}
