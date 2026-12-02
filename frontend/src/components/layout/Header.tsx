import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HeartPulse, Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  getAuthenticatedNavigation,
  publicNavigation,
  ROUTES,
  type UserType,
} from "@/config/navigation";
import { cn } from "@/lib/utils";

interface HeaderProps {
  isAuthenticated?: boolean;
  userType?: UserType;
  userName?: string;
}

export function Header({
  isAuthenticated = false,
  userName = "Rahul Sharma",
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(
    () => sessionStorage.getItem("sidebar-open") !== "false",
  );
  const workspaceLinks = [
    ...getAuthenticatedNavigation("patient").filter(
      ({ href }) => href !== ROUTES.hireNurse,
    ),
    ...getAuthenticatedNavigation("doctor"),
    ...getAuthenticatedNavigation("admin"),
  ];
  const siteLinks = publicNavigation.filter(({ href }) => href !== ROUTES.home);

  const renderSidebar = () => (
    <div className="flex h-full flex-col gap-6 overflow-y-auto p-4">
      <nav aria-label="Site navigation" className="space-y-5">
        {[
          { title: "Website", links: siteLinks },
          {
            title: "Workspaces",
            links: workspaceLinks,
          },
        ].map(({ title, links }) => (
          <div key={title}>
            <p className="mb-2 rounded-md bg-primary/10 px-3 py-2 text-xs font-bold uppercase tracking-wider text-primary">
              {title}
            </p>
            {links.map(({ href, name }) => (
              <NavLink
                key={href}
                to={href}
                end
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "flex min-h-11 items-center rounded-lg px-3 text-sm font-medium",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )
                }
              >
                {name}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div className="mt-auto flex items-center justify-between gap-2 border-t pt-4">
        {isAuthenticated ? (
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{userName}</p>
            <Link
              to={ROUTES.login}
              onClick={() => setIsOpen(false)}
              className="text-sm text-muted-foreground hover:underline"
            >
              Exit workspace
            </Link>
          </div>
        ) : (
          <Button variant="outline" asChild>
            <Link to={ROUTES.login} onClick={() => setIsOpen(false)}>
              Sign in
            </Link>
          </Button>
        )}
      </div>
    </div>
  );

  return (
    <>
      <header
        data-sidebar-open={desktopOpen}
        className="app-header sticky top-0 z-40 border-b bg-background"
      >
        <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            to={ROUTES.home}
            className="flex items-center gap-2 text-lg font-semibold"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
              <HeartPulse className="h-5 w-5" aria-hidden="true" />
            </span>
            MediCare+
          </Link>
          <Button
            variant="outline"
            size="icon"
            className="hidden lg:inline-flex"
            aria-label={desktopOpen ? "Close sidebar" : "Open sidebar"}
            aria-expanded={desktopOpen}
            aria-controls="desktop-sidebar"
            onClick={() => {
              sessionStorage.setItem("sidebar-open", String(!desktopOpen));
              setDesktopOpen(!desktopOpen);
            }}
          >
            {desktopOpen ? <PanelLeftClose /> : <PanelLeftOpen />}
          </Button>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Open navigation"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="flex w-[min(20rem,90vw)] flex-col p-0"
            >
              <SheetTitle className="border-b px-4 py-4">
                MediCare+ navigation
              </SheetTitle>
              <div className="min-h-0 flex-1">{renderSidebar()}</div>
            </SheetContent>
          </Sheet>
        </div>
      </header>
      <aside
        id="desktop-sidebar"
        className={cn(
          "fixed bottom-0 left-0 top-16 hidden w-64 border-r bg-card",
          desktopOpen && "lg:block",
        )}
      >
        {renderSidebar()}
      </aside>
    </>
  );
}
