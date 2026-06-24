import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Heart, Menu, User, LogOut, Bell, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

interface HeaderProps {
  isAuthenticated?: boolean;
  userType?: "patient" | "doctor" | "admin";
  userName?: string;
}

export function Header({
  isAuthenticated = false,
  userType = "patient",
  userName = "Rahul Sharma",
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Book Doctor", href: "/book-doctor" },
    { name: "Book Test", href: "/book-test" },
    { name: "Hire Nurse", href: "/hire-nurse" },
    { name: "Hospitals", href: "/hospitals" },
  ];

  const authenticatedNavigation = [
    {
      name: "Dashboard",
      href: userType === "doctor" ? "/doctor-dashboard" : "/dashboard",
    },
    { name: "My Medications", href: "/medications" },
    { name: "My Reports", href: "/reports" },
    ...(userType === "admin" ? [{ name: "Admin Panel", href: "/admin" }] : []),
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 transition-all duration-300">
      <div className="absolute inset-0 bg-gradient-to-r from-health-primary/5 via-transparent to-health-secondary/5" />
      <div className="w-full px-4 md:px-6 flex h-16 items-center relative">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="flex items-center justify-center w-10 h-10 bg-health-primary rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 glow-primary group-hover:shadow-lg">
            <Heart className="h-6 w-6 text-white transition-all duration-300 group-hover:scale-110" />
          </div>
          <span className="text-xl font-bold gradient-text hover:scale-105 transition-transform duration-300">
            MediCare+
          </span>
        </Link>
        {/* Desktop Navigation */}
        <nav className="hidden md:flex flex-1 mx-4 lg:mx-8 items-center space-x-3 lg:space-x-5 xl:space-x-6">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={`text-[13px] xl:text-sm whitespace-nowrap font-medium transition-all duration-300 hover:text-health-primary hover:scale-110 relative group flex items-center gap-2 ${
                isActive(item.href)
                  ? "text-health-primary"
                  : "text-muted-foreground"
              }`}
            >
              {item.name}
              <span
                className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-health-primary transition-all duration-300 group-hover:w-full ${
                  isActive(item.href) ? "w-full" : ""
                }`}
              />
            </Link>
          ))}
          {isAuthenticated &&
            authenticatedNavigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-[13px] xl:text-sm whitespace-nowrap font-medium transition-all duration-300 hover:text-health-primary hover:scale-110 relative group flex items-center gap-2 ${
                  isActive(item.href)
                    ? "text-health-primary"
                    : "text-muted-foreground"
                }`}
              >
                {item.name}
                <span
                  className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-health-primary transition-all duration-300 group-hover:w-full ${
                    isActive(item.href) ? "w-full" : ""
                  }`}
                />
              </Link>
            ))}
        </nav>

        <div className="flex shrink-0 items-center justify-end space-x-2 md:space-x-4">
          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Notifications */}
          {isAuthenticated && (
            <Button
              variant="ghost"
              size="sm"
              className="relative hover:scale-110 transition-all duration-300 hover:bg-health-primary/10"
            >
              <Bell className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-health-error text-white text-xs pulse-glow">
                3
              </Badge>
            </Button>
          )}

          {/* User Menu or Login */}
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full"
                >
                  <div className="flex items-center justify-center w-8 h-8 bg-health-primary rounded-full">
                    <User className="h-4 w-4 text-white" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    <p className="font-medium">{userName}</p>
                    <p className="w-[200px] truncate text-sm text-muted-foreground">
                      {userType === "doctor"
                        ? "Healthcare Professional"
                        : userType === "admin"
                          ? "Administrator"
                          : "Patient"}
                    </p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                {authenticatedNavigation.map((item) => (
                  <Link key={item.name} to={item.href} className="w-full">
                    <DropdownMenuItem className="cursor-pointer">
                      {item.name}
                    </DropdownMenuItem>
                  </Link>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                asChild
                className="hover:scale-105 transition-all duration-300 hover:bg-health-primary/10"
              >
                <Link to="/login">Sign In</Link>
              </Button>
              <Button
                asChild
                className="bg-health-primary hover:bg-health-primary/90 magnetic-button hover-lift"
              >
                <Link to="/login">Get Started</Link>
              </Button>
            </div>
          )}

          {/* Mobile menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" className="md:hidden" size="sm">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-sm font-medium transition-colors hover:text-health-primary ${
                      isActive(item.href)
                        ? "text-health-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}

                {isAuthenticated &&
                  authenticatedNavigation.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`text-sm font-medium transition-colors hover:text-health-primary ${
                        isActive(item.href)
                          ? "text-health-primary"
                          : "text-muted-foreground"
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
