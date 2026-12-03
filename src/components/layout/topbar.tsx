import { useState } from "react";
import { Menu } from "lucide-react";

import { SidebarContent } from "@/components/layout/sidebar-content";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

export function TopBar() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b-2 border-ink bg-sidebar px-3 text-sidebar-foreground sm:px-4 lg:hidden">
      {/* Below lg, the Sidebar (nav, Agent history, account menu) lives behind
          this hamburger button instead of being flattened into the bar
          itself — tapping it opens the identical content in a Sheet. */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setNavOpen(true)}
        aria-label="Open navigation"
        className="shrink-0 text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-white"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <span className="flex items-center gap-2 font-display text-sm font-black uppercase tracking-tight text-white">
        <span aria-hidden className="inline-block h-2.5 w-2.5 rotate-45 bg-primary" />
        OneCrawler
      </span>

      <Sheet open={navOpen} onOpenChange={setNavOpen}>
        <SheetContent side="left" className="dark w-72 max-w-[85%] gap-0 border-r-2 border-ink bg-sidebar p-0 text-sidebar-foreground">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SidebarContent onNavigate={() => setNavOpen(false)} />
        </SheetContent>
      </Sheet>
    </header>
  );
}
