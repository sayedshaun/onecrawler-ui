import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

// Editorial section header for the interior pages: a mono eyebrow with the
// signal bar, a heavy uppercase display title, the blurb, and a 2px ink rule
// underneath. `eyebrow` defaults to "OneCrawler" so existing call sites keep
// working without changes.
export function PageHeader({
  icon: Icon,
  title,
  description,
  actions,
  eyebrow = "OneCrawler",
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  actions?: ReactNode;
  eyebrow?: string;
}) {
  return (
    <div className="border-b-2 border-foreground pb-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="eyebrow flex items-center gap-2">
            <span aria-hidden className="inline-block h-3.5 w-1 bg-primary" />
            <Icon aria-hidden className="h-3.5 w-3.5" />
            {eyebrow}
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-black uppercase leading-[0.95] tracking-tightest text-foreground md:text-[2.5rem]">
            {title}
          </h1>
        </div>
        {actions && <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">{actions}</div>}
      </div>
      {description && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  );
}
