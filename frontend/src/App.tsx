import { lazy, Suspense } from "react";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Loading } from "@/components/ui/loading";
import { ROUTES } from "@/config/navigation";

const Home = lazy(() => import("@/pages/Home"));
const About = lazy(() => import("@/pages/About"));
const Login = lazy(() => import("@/pages/Login"));
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const DoctorDashboard = lazy(() => import("@/pages/DoctorDashboard"));
const HireNurse = lazy(() => import("@/pages/HireNurse"));
const MyMedications = lazy(() => import("@/pages/MyMedications"));
const MyReports = lazy(() => import("@/pages/MyReports"));
const AdminPanel = lazy(() => import("@/pages/AdminPanel"));
const NotFound = lazy(() => import("@/pages/NotFound"));

const App = () => (
  <ThemeProvider defaultTheme="system" storageKey="healthcare-ui-theme">
    <BrowserRouter>
      <Suspense fallback={<Loading className="min-h-screen" size="lg" />}>
        <Routes>
          <Route path={ROUTES.home} element={<Home />} />
          <Route path={ROUTES.about} element={<About />} />
          <Route path={ROUTES.login} element={<Login />} />
          <Route path={ROUTES.dashboard} element={<Dashboard />} />
          <Route path={ROUTES.doctorDashboard} element={<DoctorDashboard />} />
          <Route path={ROUTES.hireNurse} element={<HireNurse />} />
          <Route path={ROUTES.medications} element={<MyMedications />} />
          <Route path={ROUTES.reports} element={<MyReports />} />
          <Route path={ROUTES.admin} element={<AdminPanel />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </ThemeProvider>
);

export default App;
