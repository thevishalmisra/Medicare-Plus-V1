export const ROUTES = {
  home: "/",
  about: "/about",
  login: "/login",
  dashboard: "/dashboard",
  doctorDashboard: "/doctor-dashboard",
  hireNurse: "/hire-nurse",
  medications: "/medications",
  reports: "/reports",
  admin: "/admin",
} as const;

export type UserType = "patient" | "doctor" | "admin";

export const publicNavigation = [
  { name: "Home", href: ROUTES.home },
  { name: "About", href: ROUTES.about },
  { name: "Caregiver support", href: ROUTES.hireNurse },
];

export const getAuthenticatedNavigation = (userType: UserType) => {
  if (userType === "doctor") {
    return [{ name: "Doctor overview", href: ROUTES.doctorDashboard }];
  }

  if (userType === "admin") {
    return [{ name: "Admin overview", href: ROUTES.admin }];
  }

  return [
    { name: "Overview", href: ROUTES.dashboard },
    { name: "Medications", href: ROUTES.medications },
    { name: "Reports", href: ROUTES.reports },
    { name: "Caregiver support", href: ROUTES.hireNurse },
  ];
};
