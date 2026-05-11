import {
  Boxes,
  CalendarClock,
  ChartColumn,
  CircleAlert,
  Headphones,
  LogOut,
  Menu,
  PackagePlus,
  Receipt,
  ShieldCheck,
  KeyRound,
  Truck,
  Users
} from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { apiRequest } from "../services/api";
import { User } from "../types";

type Props = {
  user: User;
  onLogout: () => void;
};

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: ChartColumn },
  { to: "/products", label: "Produtos", icon: Boxes },
  { to: "/movements", label: "Movimentacoes", icon: PackagePlus },
  { to: "/alerts", label: "Alertas", icon: CircleAlert },
  { to: "/orders", label: "Pedidos", icon: Truck },
  { to: "/automation", label: "API", icon: KeyRound },
  { to: "/recurrences", label: "Recorrencias", icon: CalendarClock },
  { to: "/users", label: "Usuarios", icon: Users },
  { to: "/support", label: "Suporte", icon: Headphones },
  { to: "/billing", label: "Assinatura", icon: Receipt }
];

export function Layout({ user, onLogout }: Props) {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openAlerts, setOpenAlerts] = useState(0);
  const navItems =
    user.role === "PLATFORM_ADMIN"
      ? [{ to: "/admin", label: "ADM SaaS", icon: ShieldCheck }]
      : NAV_ITEMS;
  const currentLabel = navItems.find((item) => item.to === location.pathname)?.label ?? "StockZap";

  useEffect(() => {
    setMobileOpen(false);
    if (user.role !== "PLATFORM_ADMIN") {
      apiRequest<{ open: number }>("/alerts/count")
        .then((payload) => setOpenAlerts(payload.open))
        .catch(() => setOpenAlerts(0));
    }
  }, [location.pathname, user.role]);

  return (
    <div className={`app-shell ${collapsed ? "app-shell--collapsed" : ""}`}>
      {mobileOpen ? <button className="mobile-backdrop" onClick={() => setMobileOpen(false)} aria-label="Fechar menu" /> : null}
      <aside className={`sidebar ${mobileOpen ? "sidebar--mobile-open" : ""}`}>
        <div className="sidebar__brand">
          <div className="sidebar__logo">SZ</div>
          <div>
            <h1>Stock<span>Zap</span></h1>
            <p>Controle de estoque via painel e WhatsApp</p>
          </div>
        </div>
        <button className="sidebar__toggle" onClick={() => setCollapsed((value) => !value)}>
          {collapsed ? "Abrir menu" : "Fechar menu"}
        </button>

        <nav className="sidebar__nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/dashboard"}
                className={({ isActive }) => `sidebar__link ${isActive ? "active" : ""}`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
                {item.to === "/alerts" && openAlerts > 0 ? <b className="nav-badge">{openAlerts}</b> : null}
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar__footer">
          <div className="sidebar__user">
            <Users size={16} />
            <div>
              <strong>{user.name}</strong>
              <span>{user.role}</span>
            </div>
          </div>
          <button className="ghost-button" onClick={onLogout}>
            <LogOut size={16} />
            Sair
          </button>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <button className="mobile-menu-button" onClick={() => setMobileOpen(true)} aria-label="Abrir menu">
            <Menu size={18} />
          </button>
          <div>
            <span className="eyebrow">StockZap</span>
            <h2>{currentLabel}</h2>
          </div>
          <div className="topbar__meta">
            <span>{new Intl.DateTimeFormat("pt-BR", { dateStyle: "full" }).format(new Date())}</span>
            <span>{user.email}</span>
          </div>
        </header>

        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
