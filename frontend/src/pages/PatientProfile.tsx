import { Link } from "react-router-dom";
import { UserRound } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/config/navigation";
import { useAccount } from "@/components/layout/AccountGate";

export default function PatientProfile() {
  const account = useAccount();
  if (!account) return null;
  const { name, email } = account;
  const missing = "Not provided";

  const sections = [
    {
      title: "Personal details",
      fields: [
        ["Full name", name],
        ["Age", missing],
        ["Date of birth", "Not provided"],
        ["Gender", missing],
        ["Email", email],
        ["Phone", "Not provided"],
      ],
    },
    {
      title: "Health information",
      fields: [
        ["Blood type", missing],
        ["Known allergies", missing],
      ],
    },
    {
      title: "Emergency contact",
      fields: [
        ["Name", missing],
        ["Relationship", missing],
        ["Phone", missing],
      ],
    },
    {
      title: "Primary care and insurance",
      fields: [
        ["Primary doctor", missing],
        ["Specialty", missing],
        ["Clinic phone", missing],
        ["Insurance provider", missing],
        ["Policy number", missing],
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      <Header isAuthenticated userName={name} />
      <main className="page-container py-8 sm:py-12">
        <div className="mb-8 flex items-start gap-4">
          <span className="rounded-xl bg-primary/10 p-3 text-primary">
            <UserRound className="size-6" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-3xl font-semibold">Patient profile</h1>
            <p className="mt-1 text-muted-foreground">
              Your account details
            </p>
          </div>
        </div>
        <div className="grid gap-5 xl:grid-cols-2">
          {sections.map(({ title, fields }) => (
            <section
              key={title}
              className="rounded-xl border bg-card p-5 sm:p-6"
            >
              <h2 className="mb-4 text-lg font-semibold">{title}</h2>
              <dl className="divide-y">
                {fields.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid gap-1 py-3 sm:grid-cols-[1fr_1.5fr] sm:gap-4"
                  >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="break-words text-sm font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="outline" asChild>
            <Link to={ROUTES.medications}>View medications</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to={ROUTES.reports}>View reports</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
