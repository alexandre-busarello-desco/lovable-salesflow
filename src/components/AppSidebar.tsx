import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import {
  LayoutDashboard,
  UserPlus,
  Users,
  Target,
  MessageCircle,
  Zap,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useMobileSidebar, useSidebarCollapsed } from "@/hooks/use-sidebar-collapsed";

const items = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/leads", label: "Leads", icon: UserPlus },
  { to: "/clientes", label: "Clientes", icon: Users },
  { to: "/oportunidades", label: "Oportunidades", icon: Target },
  { to: "/followup", label: "Follow up", icon: MessageCircle },
] as const;

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { collapsed, toggle } = useSidebarCollapsed();
  const { open: mobileOpen, setOpen: setMobileOpen } = useMobileSidebar();

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // On mobile we ignore the collapsed state (always show full)
  const isCollapsed = collapsed;

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex flex-col bg-sidebar text-sidebar-foreground transition-transform duration-300 ease-out",
          // Width: full on mobile, collapsible on desktop
          "w-64 lg:w-auto",
          isCollapsed ? "lg:w-[72px]" : "lg:w-60",
          // Mobile: slide in/out; Desktop: always visible
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0",
        )}
      >
        <div
          className={cn(
            "flex flex-col gap-3 px-4 py-6",
            isCollapsed && "lg:items-center lg:px-2",
          )}
        >
          <div className={cn("flex items-center gap-2", isCollapsed && "lg:justify-center")}>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Zap className="h-5 w-5" />
            </div>
            <span
              className={cn(
                "flex-1 truncate text-lg font-semibold tracking-tight",
                isCollapsed && "lg:hidden",
              )}
            >
              SalesFlow
            </span>

            {/* Mobile close */}
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu"
              className="flex h-7 w-7 items-center justify-center rounded-md text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Desktop collapse */}
            <button
              type="button"
              onClick={toggle}
              aria-label="Recolher menu"
              className={cn(
                "hidden h-7 w-7 items-center justify-center rounded-md text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors lg:flex",
                isCollapsed && "lg:hidden",
              )}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
          {isCollapsed && (
            <button
              type="button"
              onClick={toggle}
              aria-label="Expandir menu"
              className="hidden h-7 w-9 items-center justify-center rounded-md text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors lg:flex"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>

        <nav className={cn("flex-1 space-y-1 py-2 px-3", isCollapsed && "lg:px-2")}>
          {items.map((item) => {
            const active =
              item.to === "/" ? pathname === "/" : pathname === item.to || pathname.startsWith(item.to + "/");
            return (
              <Link
                key={item.to}
                to={item.to}
                title={isCollapsed ? item.label : undefined}
                className={cn(
                  "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isCollapsed && "lg:justify-center lg:px-0",
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground",
                )}
              >
                <item.icon className="h-[18px] w-[18px] shrink-0" strokeWidth={2} />
                <span className={cn("truncate", isCollapsed && "lg:hidden")}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div
          className={cn(
            "mb-4 mx-3 flex items-center gap-3 rounded-lg border border-sidebar-border/60 bg-sidebar-accent/40 px-3 py-3",
            isCollapsed && "lg:mx-2 lg:justify-center lg:p-2",
          )}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/20 text-sm font-semibold text-primary-foreground">
            AS
          </div>
          <div className={cn("min-w-0", isCollapsed && "lg:hidden")}>
            <div className="truncate text-sm font-medium text-sidebar-foreground">Ana Silva</div>
            <div className="truncate text-xs text-sidebar-muted">Sales Manager</div>
          </div>
        </div>
      </aside>
    </>
  );
}
