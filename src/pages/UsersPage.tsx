import { FormEvent, useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import { SectionCard } from "../components/SectionCard";

type TeamUser = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  role: string;
  active: boolean;
  forcePasswordChange: boolean;
};

function generateTemporaryPassword() {
  return `StockZap${Math.floor(1000 + Math.random() * 9000)}!`;
}

export function UsersPage() {
  const [users, setUsers] = useState<TeamUser[]>([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "OPERATOR",
    temporaryPassword: generateTemporaryPassword()
  });
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  async function loadUsers() {
    try {
      setUsers(await apiRequest<TeamUser[]>("/users"));
    } catch (reason) {
      setError((reason as Error).message);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setIsSaving(true);

    try {
      await apiRequest<TeamUser>("/users", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          phone: form.phone || null
        })
      });
      setMessage(`Usuario criado. Envie este acesso: ${form.email} / ${form.temporaryPassword}`);
      setForm({ name: "", email: "", phone: "", role: "OPERATOR", temporaryPassword: generateTemporaryPassword() });
      await loadUsers();
    } catch (reason) {
      setError((reason as Error).message);
    } finally {
      setIsSaving(false);
    }
  }

  async function toggleUser(user: TeamUser) {
    setError(null);
    setMessage(null);

    try {
      await apiRequest<TeamUser>(`/users/${user.id}`, {
        method: "PATCH",
        body: JSON.stringify({ active: !user.active })
      });
      setMessage(user.active ? "Usuario desativado." : "Usuario reativado.");
      await loadUsers();
    } catch (reason) {
      setError((reason as Error).message);
    }
  }

  return (
    <div className="stack gap-16">
      {error ? <div className="error-box">{error}</div> : null}
      {message ? <div className="success-box">{message}</div> : null}

      <SectionCard title="Usuarios da conta" subtitle="Crie acessos para sua equipe sem chamar o suporte.">
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Nome
            <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          </label>
          <label>
            E-mail
            <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          </label>
          <label>
            Telefone
            <input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
          </label>
          <label>
            Perfil
            <select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}>
              <option value="OPERATOR">Operador</option>
              <option value="MANAGER">Gerente</option>
              <option value="OWNER">Dono</option>
            </select>
          </label>
          <label className="form-grid__full">
            Senha temporaria
            <input
              value={form.temporaryPassword}
              onChange={(event) => setForm({ ...form, temporaryPassword: event.target.value })}
              minLength={8}
              required
            />
          </label>
          <button
            type="button"
            className="secondary-button"
            onClick={() => setForm({ ...form, temporaryPassword: generateTemporaryPassword() })}
          >
            Gerar senha
          </button>
          <button className="primary-button" disabled={isSaving}>
            {isSaving ? "Criando..." : "Criar usuario"}
          </button>
        </form>
      </SectionCard>

      <SectionCard title="Equipe ativa" subtitle="Desative acessos antigos sem apagar o historico.">
        <table className="data-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>E-mail</th>
              <th>Perfil</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <span className={`status-pill ${user.active ? "ok" : "zerado"}`}>
                    {user.active ? "ativo" : "inativo"}
                  </span>
                </td>
                <td>
                  <button className="secondary-button" onClick={() => toggleUser(user)}>
                    {user.active ? "Desativar" : "Reativar"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>
    </div>
  );
}
