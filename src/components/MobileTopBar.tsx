import { Menu, Zap } from "lucide-react";
import { useMobileSidebar } from "@/hooks/use-sidebar-collapsed";

export function MobileTopBar() {
  const { toggle } = useMobileSidebar();
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-border bg-background/95 px-4 backdrop-blur lg:hidden">
      <button
        type="button"
        onClick={toggle}
        aria-label="Abrir menu"
        className="-ml-1 flex h-9 w-9 items-center justify-center rounded-md text-foreground hover:bg-muted"
      >
        <Menu className="h-5 w-5" />
      </button>
      <div className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Zap className="h-4 w-4" />
        </div>
        <span className="text-base font-semibold tracking-tight text-foreground">SalesFlow</span>
      </div>
    </header>
  );
}
