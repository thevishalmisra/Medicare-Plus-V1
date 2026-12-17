export const ROUTES = {
  home: "/",
  about: "/about",
  login: "/login",
  dashboard: "/dashboard",
  doctorDashboard: "/doctor-dashboard",
  hireNurse: "/hire-nurse",
  medications: "/medications",
  smartDispenser: "/smart-dispenser",
  reports: "/reports",
  patientProfile: "/patient-profile",
} as const;

export type UserType = "patient" | "doctor";

export const sidebarLinks = [
  { name: "About", href: ROUTES.about },
  { name: "Patient profile", href: ROUTES.patientProfile },
  { name: "Caregiver support", href: ROUTES.hireNurse },
  { name: "Medications", href: ROUTES.medications },
  { name: "Smart pill dispenser", href: ROUTES.smartDispenser },
  { name: "Reports", href: ROUTES.reports },
  { name: "Doctor overview", href: ROUTES.doctorDashboard },
];
