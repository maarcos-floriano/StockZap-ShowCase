import { FormEvent, useState } from "react";
import { requestPasswordReset } from "../services/api";

type Props = {
  onSubmit: (email: string, password: string) => Promise<void>;
  error?: string | null;
};

export function LoginPage({ onSubmit, error }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    try {
      await onSubmit(email, password);
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword() {
    setLoading(true);
    try {
      const payload = await requestPasswordReset(email);
      setResetMessage(payload.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-card__brand">
          <div className="login-card__logo">SZ</div>
          <div>
            <h1>StockZap</h1>
            <p>Estoque em dia, simples, rápido e pelo WhatsApp.</p>
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            E-mail
            <input value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <label>
            Senha
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          {error ? <div className="error-box">{error}</div> : null}
          <button type="submit" className="primary-button" disabled={loading}>
            {loading ? "Entrando..." : "Entrar no painel"}
          </button>
          <button type="button" className="secondary-button" onClick={handleForgotPassword} disabled={loading}>
            Esqueci minha senha
          </button>
          {resetMessage ? <div className="success-box">{resetMessage}</div> : null}
        </form>
      </div>
    </div>
  );
}
