import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  FileText,
  HeartPulse,
  LockKeyhole,
  Pill,
  ShieldCheck,
  UserRoundCheck,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ROUTES } from "@/config/navigation";

const features = [
  {
    icon: Pill,
    title: "Medication routines",
    description:
      "Keep doses, timings, and refill information together in one clear view.",
  },
  {
    icon: FileText,
    title: "Health records",
    description:
      "Organize reports and important health information so it is easy to find.",
  },
  {
    icon: UserRoundCheck,
    title: "Caregiver support",
    description:
      "Review verified nurses and home-care professionals based on your needs.",
  },
  {
    icon: ShieldCheck,
    title: "Private by design",
    description:
      "Clear privacy controls help you understand how your health data is handled.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <section className="home-hero border-b">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-semibold text-primary">
                Health management, made clearer
              </p>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                Your everyday health information, in one calm place.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
                Track medications, keep reports organized, and find caregiver
                support without complicated menus or medical jargon.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <Link to={ROUTES.login}>
                    Create your account <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to={ROUTES.about}>See how it works</Link>
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  Simple setup
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  Mobile friendly
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  Clear privacy controls
                </span>
              </div>
            </div>

            <Card className="overflow-hidden border bg-card shadow-lg shadow-slate-900/5">
              <div className="border-b bg-muted/50 px-6 py-4">
                <p className="text-sm font-medium">Today</p>
                <p className="text-xs text-muted-foreground">
                  Your health overview
                </p>
              </div>
              <CardContent className="space-y-5 p-6">
                <div className="rounded-xl border p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="rounded-lg bg-primary/10 p-2 text-primary">
                        <Pill className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-sm font-medium">
                          Morning medication
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Lisinopril · 10 mg
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      Taken
                    </span>
                  </div>
                </div>
                <div className="rounded-xl border p-4">
                  <div className="flex items-center gap-3">
                    <span className="rounded-lg bg-blue-50 p-2 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                      <FileText className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-medium">Recent report</p>
                      <p className="text-xs text-muted-foreground">
                        Blood work · Added 2 days ago
                      </p>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl bg-primary/5 p-4">
                  <div className="flex items-start gap-3">
                    <HeartPulse className="mt-0.5 h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium">
                        A steady routine matters
                      </p>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        You completed 6 of 7 medication check-ins this week.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="page-section">
          <div className="page-container">
            <div className="mb-10 max-w-2xl">
              <p className="text-sm font-semibold text-primary">
                Built around real routines
              </p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
                Less searching. More clarity.
              </h2>
              <p className="mt-4 text-muted-foreground">
                The essentials are easy to reach, with plain language and no
                unnecessary steps.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} className="h-full">
                  <CardContent className="p-6">
                    <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <feature.icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-semibold">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y bg-card py-14 sm:py-20">
          <div className="page-container grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold text-primary">
                Designed for trust
              </p>
              <h2 className="mt-2 text-3xl font-semibold">
                Your information should feel understandable and under your
                control.
              </h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                MediCare+ uses clear labels, predictable navigation, and visible
                status messages so you always know what happened and what to do
                next.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border bg-background p-5">
                <LockKeyhole className="h-5 w-5 text-primary" />
                <h3 className="mt-4 font-medium">Privacy first</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Sensitive information is treated as private by default.
                </p>
              </div>
              <div className="rounded-xl border bg-background p-5">
                <ShieldCheck className="h-5 w-5 text-primary" />
                <h3 className="mt-4 font-medium">Clear guidance</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Health content supports care—it does not replace a
                  professional.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="page-section">
          <div className="page-container">
            <div className="rounded-2xl bg-primary px-6 py-10 text-primary-foreground sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-semibold">
                  Start with the health information you already have.
                </h2>
                <p className="mt-3 text-primary-foreground/80">
                  Create a profile, add your medications, and keep important
                  records within reach.
                </p>
              </div>
              <Button
                size="lg"
                variant="secondary"
                asChild
                className="mt-6 lg:mt-0"
              >
                <Link to={ROUTES.login}>
                  Get started <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
