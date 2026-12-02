import { createContext, useContext, useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { api, ApiError, errorMessage, type Account } from "@/lib/api";
import { ROUTES } from "@/config/navigation";

const AccountContext = createContext<Account | null>(null);
export const useAccount = () => useContext(AccountContext);

export function AccountGate({ role }: { role: Account["role"] }) {
  const [account, setAccount] = useState<Account | null>();
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    api<Account>("/account").then(
      (result) => { if (active) setAccount(result); },
      (failure) => {
        if (!active) return;
        if (failure instanceof ApiError && failure.status === 401) setAccount(null);
        else setError(errorMessage(failure));
      },
    );
    return () => { active = false; };
  }, []);
  if (error) return <p className="page-container py-8" role="alert">{error}</p>;
  if (account === undefined) return <p className="page-container py-8" role="status">Checking your session…</p>;
  if (!account) return <Navigate to={ROUTES.login} replace />;
  if (account.role !== role) {
    return <Navigate to={account.role === "doctor" ? ROUTES.doctorDashboard : ROUTES.dashboard} replace />;
  }
  return <AccountContext.Provider value={account}><Outlet /></AccountContext.Provider>;
}
