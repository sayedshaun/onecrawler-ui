import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-none border-2 border-dashed border-input bg-card/60 px-6 py-16 text-center">
      <div className="relative flex h-12 w-12 items-center justify-center border-2 border-foreground bg-card text-primary shadow-hard-xs">
        <Icon className="h-5 w-5" />
      </div>
      <div className="relative space-y-1">
        <p className="font-display text-base font-black uppercase tracking-tight text-foreground">{title}</p>
        {description && (
          <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {action && <div className="relative">{action}</div>}
    </div>
  );
}
