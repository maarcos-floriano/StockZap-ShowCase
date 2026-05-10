import { FormEvent, useEffect, useState } from "react";
import { MetricCard } from "../components/MetricCard";
import { SectionCard } from "../components/SectionCard";
import { apiRequest } from "../services/api";

type Overview = {
  tenants: number;
  activeSubscriptions: number;
  openTickets: number;
  activeUsers: number;
};

type TenantRow = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  status: string;
  users: number;
  products: number;
  tickets: number;
  subscription?: { id: string; provider: string; status: string; planCode: PlanCode; planName: string; amount?: string | null; aiMessagesLimit: number } | null;
};

type PlanCode = "STARTER" | "PRO" | "BUSINESS";

type AdminUser = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  role: string;
  active: boolean;
  forcePasswordChange: boolean;
};

type TenantDetails = TenantRow & {
  document?: string | null;
  users: AdminUser[];
  subscriptions: Array<{ id: string; provider: string; status: string; planCode: PlanCode; planName: string; amount?: string | null; aiMessagesLimit: number }>;
  _count: { products: number; movements: number; supportTickets: number };
};

type AdminTicket = {
  id: string;
  subject: string;
  message: string;
  status: string;
  priority: string;
  adminNotes?: string | null;
  tenant: { name: string; email: string };
  requester?: { name: string; email: string } | null;
};

export function AdminPage() {
  const [overview, setOverview] = useState<Overview | null>(null);
  const [tenants, setTenants] = useState<TenantRow[]>([]);
  const [tickets, setTickets] = useState<AdminTicket[]>([]);
  const [selectedTenant, setSelectedTenant] = useState<TenantDetails | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [ticketNotes, setTicketNotes] = useState<Record<string, string>>({});
  const [tenantForm, setTenantForm] = useState({
    companyName: "",
    ownerName: "",
    email: "",
    phone: "",
    document: "",
    status: "ACTIVE",
    planCode: "PRO" as PlanCode,
    amount: "197",
    aiMessagesLimit: "5000",
    temporaryPassword: ""
  });
  const [userForm, setUserForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "OPERATOR",
    temporaryPassword: ""
  });

  async function loadAdmin() {
    const [overviewPayload, tenantsPayload, ticketsPayload] = await Promise.all([
      apiRequest<Overview>("/admin/overview"),
      apiRequest<TenantRow[]>("/admin/tenants"),
      apiRequest<AdminTicket[]>("/admin/tickets")
    ]);
    setOverview(overviewPayload);
    setTenants(tenantsPayload);
    setTickets(ticketsPayload);
  }

  async function loadTenant(id: string) {
    const payload = await apiRequest<TenantDetails>(`/admin/tenants/${id}`);
    setSelectedTenant(payload);
  }

  useEffect(() => {
    loadAdmin();
  }, []);

  async function createTenant(event: FormEvent) {
    event.preventDefault();
    const payload = await apiRequest<{ onboarding: { email: string; temporaryPassword: string }; tenant: TenantRow }>("/admin/tenants", {
      method: "POST",
      body: JSON.stringify({
        ...tenantForm,
        amount: tenantForm.amount ? Number(tenantForm.amount) : undefined,
        aiMessagesLimit: tenantForm.aiMessagesLimit ? Number(tenantForm.aiMessagesLimit) : undefined,
        temporaryPassword: tenantForm.temporaryPassword || undefined
      })
    });

    setMessage(`Acesso criado: ${payload.onboarding.email} / ${payload.onboarding.temporaryPassword}`);
    setTenantForm({
      companyName: "",
      ownerName: "",
      email: "",
      phone: "",
      document: "",
      status: "ACTIVE",
      planCode: "PRO",
      amount: "197",
      aiMessagesLimit: "5000",
      temporaryPassword: ""
    });
    await loadAdmin();
    await loadTenant(payload.tenant.id);
  }

  function updatePlanForm(planCode: PlanCode) {
    const defaults = {
      STARTER: { amount: "97", aiMessagesLimit: "500" },
      PRO: { amount: "197", aiMessagesLimit: "5000" },
      BUSINESS: { amount: "497", aiMessagesLimit: "20000" }
    }[planCode];

    setTenantForm({ ...tenantForm, planCode, ...defaults });
  }

  async function updateTenantPlan(planCode: PlanCode) {
    if (!selectedTenant) return;
    const defaults = {
      STARTER: { amount: 97, aiMessagesLimit: 500 },
      PRO: { amount: 197, aiMessagesLimit: 5000 },
      BUSINESS: { amount: 497, aiMessagesLimit: 20000 }
    }[planCode];

    await apiRequest(`/admin/tenants/${selectedTenant.id}/subscription`, {
      method: "PATCH",
      body: JSON.stringify({ planCode, ...defaults })
    });
    setMessage(`Plano atualizado para ${planCode}.`);
    await loadTenant(selectedTenant.id);
    await loadAdmin();
  }

  async function updateTicket(ticket: AdminTicket, status: string) {
    await apiRequest(`/admin/tickets/${ticket.id}`, {
      method: "PATCH",
      body: JSON.stringify({
        status,
        adminNotes: ticketNotes[ticket.id] ?? ticket.adminNotes ?? ""
      })
    });
    setMessage("Chamado atualizado e feedback enviado ao cliente quando o e-mail estiver liberado.");
    await loadAdmin();
  }

  async function updateTenantStatus(tenant: TenantRow, status: string) {
    await apiRequest(`/admin/tenants/${tenant.id}`, {
      method: "PATCH",
      body: JSON.stringify({ status })
    });
    await loadAdmin();
    await loadTenant(tenant.id);
  }

  async function createUser(event: FormEvent) {
    event.preventDefault();
    if (!selectedTenant) return;

    const payload = await apiRequest<{ onboarding: { email: string; temporaryPassword: string } }>(`/admin/tenants/${selectedTenant.id}/users`, {
      method: "POST",
      body: JSON.stringify({ ...userForm, temporaryPassword: userForm.temporaryPassword || undefined })
    });
    setMessage(`Acesso criado: ${payload.onboarding.email} / ${payload.onboarding.temporaryPassword}`);
    setUserForm({ name: "", email: "", phone: "", role: "OPERATOR", temporaryPassword: "" });
    await loadTenant(selectedTenant.id);
    await loadAdmin();
  }

  async function resetUserPassword(user: AdminUser) {
    const payload = await apiRequest<{ onboarding: { email: string; temporaryPassword: string } }>(`/admin/users/${user.id}/reset-password`, {
      method: "POST",
      body: JSON.stringify({})
    });
    setMessage(`Nova senha temporaria: ${payload.onboarding.email} / ${payload.onboarding.temporaryPassword}`);
  }

  async function toggleUser(user: AdminUser) {
    if (!selectedTenant) return;
    await apiRequest(`/admin/users/${user.id}`, {
      method: "PATCH",
      body: JSON.stringify({ active: !user.active })
    });
    await loadTenant(selectedTenant.id);
    await loadAdmin();
  }

  return (
    <div className="stack gap-16">
      <div className="metrics-grid">
        <MetricCard label="Clientes" value={overview?.tenants ?? 0} hint="Contas cadastradas" />
        <MetricCard label="Assinaturas ativas" value={overview?.activeSubscriptions ?? 0} hint="Pagando agora" />
        <MetricCard label="Chamados abertos" value={overview?.openTickets ?? 0} hint="Suporte pendente" tone="warning" />
        <MetricCard label="Usuarios ativos" value={overview?.activeUsers ?? 0} hint="Acessos liberados" />
      </div>

      {message ? <div className="success-box">{message}</div> : null}

      <div className="content-grid">
        <SectionCard title="Criar cliente manual" subtitle="Para venda por Pix, contrato ou implantacao assistida.">
          <form className="form-grid" onSubmit={createTenant}>
            <label>
              Empresa
              <input value={tenantForm.companyName} onChange={(event) => setTenantForm({ ...tenantForm, companyName: event.target.value })} required />
            </label>
            <label>
              Responsavel
              <input value={tenantForm.ownerName} onChange={(event) => setTenantForm({ ...tenantForm, ownerName: event.target.value })} required />
            </label>
            <label>
              E-mail de acesso
              <input type="email" value={tenantForm.email} onChange={(event) => setTenantForm({ ...tenantForm, email: event.target.value })} required />
            </label>
            <label>
              WhatsApp
              <input value={tenantForm.phone} onChange={(event) => setTenantForm({ ...tenantForm, phone: event.target.value })} placeholder="5511999999999" />
            </label>
            <label>
              Documento
              <input value={tenantForm.document} onChange={(event) => setTenantForm({ ...tenantForm, document: event.target.value })} />
            </label>
            <label>
              Status
              <select value={tenantForm.status} onChange={(event) => setTenantForm({ ...tenantForm, status: event.target.value })}>
                <option value="ACTIVE">Ativo</option>
                <option value="TRIAL">Teste</option>
                <option value="PAST_DUE">Pendente</option>
                <option value="CANCELLED">Cancelado</option>
              </select>
            </label>
            <label>
              Plano
              <select value={tenantForm.planCode} onChange={(event) => updatePlanForm(event.target.value as PlanCode)}>
                <option value="STARTER">Starter - R$97</option>
                <option value="PRO">Pro - R$197</option>
                <option value="BUSINESS">Business - R$497+</option>
              </select>
            </label>
            <label>
              Valor mensal
              <input type="number" value={tenantForm.amount} onChange={(event) => setTenantForm({ ...tenantForm, amount: event.target.value })} />
            </label>
            <label>
              Mensagens IA/mes
              <input type="number" value={tenantForm.aiMessagesLimit} onChange={(event) => setTenantForm({ ...tenantForm, aiMessagesLimit: event.target.value })} />
            </label>
            <label className="form-grid__full">
              Senha temporaria opcional
              <input value={tenantForm.temporaryPassword} onChange={(event) => setTenantForm({ ...tenantForm, temporaryPassword: event.target.value })} />
            </label>
            <button className="primary-button">Criar acesso</button>
          </form>
        </SectionCard>

        <SectionCard title="Clientes" subtitle="Clique em um cliente para gerenciar.">
          <table className="data-table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Status</th>
                <th>Usuarios</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {tenants.map((tenant) => (
                <tr key={tenant.id}>
                  <td>
                    <strong>{tenant.name}</strong>
                    <small className="muted-line">{tenant.email}</small>
                    <small className="muted-line">{tenant.phone}</small>
                  </td>
                  <td><span className={`status-pill ${tenant.status === "ACTIVE" ? "ok" : "baixo"}`}>{tenant.status}</span></td>
                  <td>{tenant.users}</td>
                  <td><button className="secondary-button" onClick={() => loadTenant(tenant.id)}>Abrir</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </SectionCard>
      </div>

      {selectedTenant ? (
        <SectionCard title={selectedTenant.name} subtitle="Dados, usuarios e controle de acesso do cliente.">
          <div className="admin-detail-grid">
            <div className="stack gap-12">
              <div className="admin-inline">
                <strong>{selectedTenant.email}</strong>
                <span>{selectedTenant.phone ?? "Sem telefone"}</span>
              </div>
              <div className="filters-row">
                <select value={selectedTenant.status} onChange={(event) => updateTenantStatus(selectedTenant, event.target.value)}>
                  <option value="ACTIVE">Ativo</option>
                  <option value="TRIAL">Teste</option>
                  <option value="PAST_DUE">Pendente</option>
                  <option value="CANCELLED">Cancelado</option>
                </select>
                <span className="kpi-inline"><strong>{selectedTenant._count.products}</strong><span>produtos</span></span>
                <span className="kpi-inline"><strong>{selectedTenant._count.movements}</strong><span>movimentos</span></span>
                <select value={selectedTenant.subscriptions[0]?.planCode ?? "PRO"} onChange={(event) => updateTenantPlan(event.target.value as PlanCode)}>
                  <option value="STARTER">Starter</option>
                  <option value="PRO">Pro</option>
                  <option value="BUSINESS">Business</option>
                </select>
                <span className="kpi-inline">
                  <strong>{selectedTenant.subscriptions[0]?.aiMessagesLimit?.toLocaleString("pt-BR") ?? "5000"}</strong>
                  <span>msgs IA/mes</span>
                </span>
              </div>
            </div>

            <form className="form-grid" onSubmit={createUser}>
              <label>
                Nome
                <input value={userForm.name} onChange={(event) => setUserForm({ ...userForm, name: event.target.value })} required />
              </label>
              <label>
                E-mail
                <input type="email" value={userForm.email} onChange={(event) => setUserForm({ ...userForm, email: event.target.value })} required />
              </label>
              <label>
                WhatsApp
                <input value={userForm.phone} onChange={(event) => setUserForm({ ...userForm, phone: event.target.value })} />
              </label>
              <label>
                Perfil
                <select value={userForm.role} onChange={(event) => setUserForm({ ...userForm, role: event.target.value })}>
                  <option value="OWNER">Dono</option>
                  <option value="MANAGER">Gerente</option>
                  <option value="OPERATOR">Operador</option>
                </select>
              </label>
              <label className="form-grid__full">
                Senha temporaria opcional
                <input value={userForm.temporaryPassword} onChange={(event) => setUserForm({ ...userForm, temporaryPassword: event.target.value })} />
              </label>
              <button className="primary-button">Criar usuario neste cliente</button>
            </form>
          </div>

          <table className="data-table admin-users-table">
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Perfil</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {selectedTenant.users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <strong>{user.name}</strong>
                    <small className="muted-line">{user.email}</small>
                    <small className="muted-line">{user.phone}</small>
                  </td>
                  <td>{user.role}</td>
                  <td><span className={`status-pill ${user.active ? "ok" : "zerado"}`}>{user.active ? "ativo" : "inativo"}</span></td>
                  <td className="table-actions">
                    <button className="secondary-button" onClick={() => resetUserPassword(user)}>Nova senha</button>
                    <button className="secondary-button" onClick={() => toggleUser(user)}>{user.active ? "Desativar" : "Ativar"}</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </SectionCard>
      ) : null}

      <SectionCard title="Chamados" subtitle="Fila de atendimento de todos os clientes.">
        <div className="stack gap-12">
          {tickets.map((ticket) => (
            <article className="alert-card" key={ticket.id}>
              <div className="stack gap-10">
                <strong>{ticket.subject}</strong>
                <p>{ticket.message}</p>
                <small>{ticket.tenant.name} - {ticket.requester?.email ?? ticket.tenant.email}</small>
                <textarea
                  rows={3}
                  placeholder="Escreva o que foi resolvido ou qual feedback o cliente deve receber"
                  value={ticketNotes[ticket.id] ?? ticket.adminNotes ?? ""}
                  onChange={(event) => setTicketNotes({ ...ticketNotes, [ticket.id]: event.target.value })}
                />
                <div className="table-actions">
                  <button className="secondary-button" onClick={() => updateTicket(ticket, "IN_PROGRESS")}>
                    Em atendimento
                  </button>
                  <button className="primary-button" onClick={() => updateTicket(ticket, "RESOLVED")}>
                    Resolver e avisar cliente
                  </button>
                </div>
              </div>
              <span className="status-pill baixo">{ticket.status}</span>
            </article>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
