import { SidebarContent } from "@/components/layout/sidebar-content";

// Persistent left nav for lg+ screens — reclaims the wide-monitor margin the
// centered content column leaves bare. Below lg, the same content shows in a
// Sheet instead, opened from the top bar's logo (see mobile-nav-sheet.tsx).
// The `dark` class scopes the dark tokens to this subtree, so the sidebar is
// always the ink console rail regardless of the app theme.
export function Sidebar() {
  return (
    <aside className="dark hidden w-72 shrink-0 flex-col border-r-2 border-ink bg-sidebar text-sidebar-foreground lg:flex">
      <SidebarContent />
    </aside>
  );
}
