import { HeartPulse, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/config/navigation";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-md">
            <Link to={ROUTES.home} className="mb-4 flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <HeartPulse className="h-5 w-5" />
              </span>
              <span className="font-semibold">MediCare+</span>
            </Link>
            <p className="text-sm leading-6 text-muted-foreground">
              A simple place to manage medications, health records, and everyday
              care.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold">Product</h2>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link to={ROUTES.about} className="hover:text-foreground">
                About
              </Link>
              <Link to={ROUTES.hireNurse} className="hover:text-foreground">
                Caregiver support
              </Link>
              <Link to={ROUTES.login} className="hover:text-foreground">
                Sign in
              </Link>
            </nav>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold">Need help?</h2>
            <div className="space-y-2 text-sm text-muted-foreground">
              <a
                href="tel:+9118001234567"
                className="flex items-center gap-2 hover:text-foreground"
              >
                <Phone className="h-4 w-4" /> +91 1800 123 4567
              </a>
              <a
                href="mailto:support@medicareplus.in"
                className="flex items-center gap-2 hover:text-foreground"
              >
                <Mail className="h-4 w-4" /> support@medicareplus.in
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MediCare+. All rights reserved.</p>
          <p>For emergencies, contact your local emergency service.</p>
        </div>
      </div>
    </footer>
  );
}
