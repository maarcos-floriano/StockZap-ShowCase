import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { DashboardPage } from "./pages/DashboardPage";
import { ProductsPage } from "./pages/ProductsPage";
import { MovementsPage } from "./pages/MovementsPage";
import { AlertsPage } from "./pages/AlertsPage";
import { OrdersPage } from "./pages/OrdersPage";
import { AutomationPage } from "./pages/AutomationPage";
import { RecurrencesPage } from "./pages/RecurrencesPage";
import { LoginPage } from "./pages/LoginPage";
import { ChangePasswordPage } from "./pages/ChangePasswordPage";
import { UsersPage } from "./pages/UsersPage";
import { SupportPage } from "./pages/SupportPage";
import { AdminPage } from "./pages/AdminPage";
import { BillingPage } from "./pages/BillingPage";
import { ResetPasswordPage } from "./pages/ResetPasswordPage";
import { LandingPage } from "./pages/LandingPage";
import { apiRequest, getStoredToken, login, setStoredToken } from "./services/api";
import { User } from "./types";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = getStoredToken();
    if (!token) {
      setLoading(false);
      return;
    }

    apiRequest<{ user: User }>("/auth/me", { token })
      .then((payload) => setUser(payload.user))
      .catch(() => setStoredToken(null))
      .finally(() => setLoading(false));
  }, []);

  async function handleLogin(email: string, password: string) {
    try {
      const payload = await login(email, password);
      setStoredToken(payload.token);
      setUser(payload.user);
      setError(null);
    } catch (reason) {
      setError((reason as Error).message);
      throw reason;
    }
  }

  function handleLogout() {
    setStoredToken(null);
    setUser(null);
  }

  if (loading) {
    return <div className="loading-screen">Preparando o painel...</div>;
  }

  if (window.location.pathname === "/") {
    return <LandingPage />;
  }

  if (window.location.pathname === "/reset-password") {
    return <ResetPasswordPage />;
  }

  if (!user) {
    return <LoginPage onSubmit={handleLogin} error={error} />;
  }

  if (user.forcePasswordChange) {
    return <ChangePasswordPage onChanged={setUser} />;
  }

  return (
    <Routes>
      <Route element={<Layout user={user} onLogout={handleLogout} />}>
        <Route path="/dashboard" element={user.role === "PLATFORM_ADMIN" ? <AdminPage /> : <DashboardPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/movements" element={<MovementsPage />} />
        <Route path="/alerts" element={<AlertsPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/automation" element={<AutomationPage />} />
        <Route path="/recurrences" element={<RecurrencesPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/billing" element={<BillingPage />} />
        {user.role === "PLATFORM_ADMIN" ? <Route path="/admin" element={<AdminPage />} /> : null}
      </Route>
      <Route path="*" element={<Navigate to={user.role === "PLATFORM_ADMIN" ? "/admin" : "/dashboard"} replace />} />
    </Routes>
  );
}
