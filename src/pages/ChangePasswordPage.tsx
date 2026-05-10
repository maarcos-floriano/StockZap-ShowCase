import { FormEvent, useState } from "react";
import { changePassword } from "../services/api";
import { User } from "../types";

type Props = {
  onChanged: (user: User) => void;
};

export function ChangePasswordPage({ onChanged }: Props) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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
      const payload = await changePassword(currentPassword, newPassword);
      onChanged(payload.user);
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
            <h1>Troque sua senha</h1>
            <p>Por seguranca, o primeiro acesso precisa definir uma senha definitiva.</p>
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            Senha temporaria
            <input type="password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} />
          </label>
          <label>
            Nova senha
            <input type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} />
          </label>
          <label>
            Confirmar nova senha
            <input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
          </label>
          {error ? <div className="error-box">{error}</div> : null}
          <button className="primary-button" disabled={loading}>
            {loading ? "Salvando..." : "Salvar e entrar"}
          </button>
        </form>
      </div>
    </div>
  );
}
