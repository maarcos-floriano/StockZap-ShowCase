import { FormEvent, useMemo, useState } from "react";
import { resetPassword } from "../services/api";

export function ResetPasswordPage() {
  const token = useMemo(() => new URLSearchParams(window.location.search).get("token") ?? "", []);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (newPassword !== confirmPassword) {
      setError("A confirmacao precisa ser igual a nova senha.");
      return;
    }

    setLoading(true);
    try {
      await resetPassword(token, newPassword);
      setMessage("Senha atualizada. Volte para o login e entre normalmente.");
      setError(null);
    } catch (reason) {
      setError((reason as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card login-card--single">
        <div className="login-card__brand">
          <div className="login-card__logo">SZ</div>
          <div>
            <h1>Nova senha</h1>
            <p>Defina uma nova senha para voltar ao painel.</p>
          </div>
        </div>
        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            Nova senha
            <input type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} required />
          </label>
          <label>
            Confirmar senha
            <input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required />
          </label>
          {error ? <div className="error-box">{error}</div> : null}
          {message ? <div className="success-box">{message}</div> : null}
          <button className="primary-button" disabled={loading || !token}>
            {loading ? "Salvando..." : "Salvar senha"}
          </button>
        </form>
      </div>
    </div>
  );
}
