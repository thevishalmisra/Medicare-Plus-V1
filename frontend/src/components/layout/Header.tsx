import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Bell,
  FileText,
  HeartPulse,
  Home,
  Info,
  LayoutDashboard,
  LogOut,
  Menu,
  Pill,
  ShieldCheck,
  User,
  UserRoundSearch,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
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

const navigationIcons = {
  [ROUTES.home]: Home,
  [ROUTES.about]: Info,
  [ROUTES.dashboard]: LayoutDashboard,
  [ROUTES.doctorDashboard]: LayoutDashboard,
  [ROUTES.admin]: ShieldCheck,
  [ROUTES.medications]: Pill,
  [ROUTES.reports]: FileText,
  [ROUTES.hireNurse]: UserRoundSearch,
};

export function Header({
  isAuthenticated = false,
  userType = "patient",
  userName = "Rahul Sharma",
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const authenticatedNavigation = getAuthenticatedNavigation(userType);

  const navLinkClass = (path: string) =>
    cn(
      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
      pathname === path
        ? "bg-primary/10 text-primary"
        : "text-muted-foreground hover:bg-muted hover:text-foreground",
    );

  const Navigation = ({ mobile = false }: { mobile?: boolean }) => (
    <nav className="space-y-1" aria-label="Primary navigation">
      {authenticatedNavigation.map((item) => {
        const Icon = navigationIcons[item.href] ?? LayoutDashboard;
        return (
          <Link
            key={item.href}
            to={item.href}
            onClick={() => mobile && setIsOpen(false)}
            className={navLinkClass(item.href)}
          >
            <Icon className="h-5 w-5" />
            {item.name}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85",
          isAuthenticated && "app-header--authenticated",
        )}
      >
        <div
          className={cn(
            "flex h-16 items-center gap-6 px-4 sm:px-6 lg:px-8",
            isAuthenticated ? "w-full" : "mx-auto max-w-7xl",
          )}
        >
          <Link to={ROUTES.home} className="flex shrink-0 items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <HeartPulse className="h-5 w-5" />
            </span>
            <span className="text-lg font-semibold tracking-tight">MediCare+</span>
          </Link>

          {!isAuthenticated && (
            <nav className="hidden flex-1 items-center gap-1 md:flex">
              {publicNavigation.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    pathname === item.href
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          )}

          <div className="ml-auto flex items-center gap-1.5">
            <ThemeToggle />
            {isAuthenticated ? (
              <Button variant="ghost" size="icon" aria-label="Notifications">
                <Bell className="h-5 w-5" />
              </Button>
            ) : (
              <>
                <Button variant="ghost" asChild className="hidden sm:inline-flex">
                  <Link to={ROUTES.login}>Sign in</Link>
                </Button>
                <Button asChild>
                  <Link to={ROUTES.login}>Create account</Link>
                </Button>
              </>
            )}

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(!isAuthenticated && "md:hidden", isAuthenticated && "lg:hidden")}
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[min(20rem,90vw)] p-0">
                <div className="border-b p-5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      <HeartPulse className="h-5 w-5" />
                    </span>
                    <span className="font-semibold">MediCare+</span>
                  </div>
                </div>
                <div className="p-4">
                  {isAuthenticated ? (
                    <Navigation mobile />
                  ) : (
                    <nav className="space-y-1">
                      {publicNavigation.map((item) => {
                        const Icon = navigationIcons[item.href] ?? Home;
                        return (
                          <Link
                            key={item.href}
                            to={item.href}
                            onClick={() => setIsOpen(false)}
                            className={navLinkClass(item.href)}
                          >
                            <Icon className="h-5 w-5" />
                            {item.name}
                          </Link>
                        );
                      })}
                    </nav>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {isAuthenticated && (
        <aside className="fixed inset-y-16 left-0 z-40 hidden w-64 border-r bg-card lg:flex lg:flex-col">
          <div className="flex-1 overflow-y-auto p-4">
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {userType === "doctor"
                ? "Doctor workspace"
                : userType === "admin"
                  ? "Administration"
                  : "My health"}
            </p>
            <Navigation />
          </div>
          <div className="border-t p-4">
            <div className="mb-3 flex items-center gap-3 rounded-lg bg-muted/60 p-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                <User className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{userName}</p>
                <p className="text-xs capitalize text-muted-foreground">{userType}</p>
              </div>
            </div>
            <Button variant="ghost" className="w-full justify-start text-muted-foreground">
              <LogOut className="h-4 w-4" />
              Sign out
            </Button>
          </div>
        </aside>
      )}
    </>
  );
}
