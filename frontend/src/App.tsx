import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Loading } from "@/components/ui/loading";
import { ROUTES } from "@/config/navigation";
import { AccountGate } from "@/components/layout/AccountGate";

const Home = lazy(() => import("@/pages/Home"));
const About = lazy(() => import("@/pages/About"));
const Login = lazy(() => import("@/pages/Login"));
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const DoctorDashboard = lazy(() => import("@/pages/DoctorDashboard"));
const HireNurse = lazy(() => import("@/pages/HireNurse"));
const MyMedications = lazy(() => import("@/pages/MyMedications"));
const SmartDispenser = lazy(() => import("@/pages/SmartDispenser"));
const MyReports = lazy(() => import("@/pages/MyReports"));
const PatientProfile = lazy(() => import("@/pages/PatientProfile"));
const NotFound = lazy(() => import("@/pages/NotFound"));

const App = () => (
  <BrowserRouter>
    <Suspense fallback={<Loading className="min-h-screen" size="lg" />}>
      <Routes>
        <Route path={ROUTES.home} element={<Home />} />
        <Route path={ROUTES.about} element={<About />} />
        <Route path={ROUTES.login} element={<Login />} />
        <Route path={ROUTES.hireNurse} element={<HireNurse />} />
        <Route element={<AccountGate role="patient" />}>
          <Route path={ROUTES.dashboard} element={<Dashboard />} />
          <Route path={ROUTES.medications} element={<MyMedications />} />
          <Route path={ROUTES.smartDispenser} element={<SmartDispenser />} />
          <Route path={ROUTES.reports} element={<MyReports />} />
          <Route path={ROUTES.patientProfile} element={<PatientProfile />} />
        </Route>
        <Route element={<AccountGate role="doctor" />}>
          <Route path={ROUTES.doctorDashboard} element={<DoctorDashboard />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default App;
