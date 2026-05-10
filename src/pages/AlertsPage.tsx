import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import { AlertItem } from "../types";
import { SectionCard } from "../components/SectionCard";

export function AlertsPage() {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function load() {
    const data = await apiRequest<AlertItem[]>("/alerts");
    setAlerts(data);
  }

  useEffect(() => {
    load().catch((reason: Error) => setError(reason.message));
  }, []);

  async function resolveAlert(id: string) {
    setError(null);
    setMessage(null);
    await apiRequest(`/alerts/${id}/resolve`, { method: "POST" });
    setMessage("Alerta resolvido.");
    await load();
  }

  async function clearResolved() {
    setError(null);
    setMessage(null);
    const result = await apiRequest<{ deleted: number }>("/alerts/resolved", { method: "DELETE" });
    setMessage(`${result.deleted} alertas resolvidos foram limpos.`);
    await load();
  }

  const openCount = alerts.filter((alert) => alert.status === "open").length;
  const resolvedCount = alerts.filter((alert) => alert.status !== "open").length;

  return (
    <SectionCard
      title="Alertas"
      subtitle={`${openCount} aguardando acao`}
      action={
        resolvedCount > 0 ? (
          <button className="secondary-button" onClick={clearResolved}>
            Limpar resolvidos
          </button>
        ) : null
      }
    >
      {error ? <div className="error-box">{error}</div> : null}
      {message ? <div className="success-box">{message}</div> : null}
      <div className="stack gap-12">
        {alerts.map((alert) => (
          <div key={alert.id} className={`alert-card ${alert.severity}`}>
            <div>
              <div className="alert-card__title-row">
                <strong>
                  {alert.status === "open" ? <span className="alert-dot" aria-hidden /> : null}
                  {alert.title}
                </strong>
                <span className={`status-pill ${alert.status === "open" ? "baixo" : "ok"}`}>
                  {alert.status}
                </span>
              </div>
              <p>{alert.message}</p>
              <small>
                {alert.productName ? `${alert.productName} - ` : ""}
                {new Date(alert.createdAt).toLocaleString("pt-BR")}
              </small>
            </div>
            {alert.status === "open" ? (
              <button className="secondary-button" onClick={() => resolveAlert(alert.id)}>
                Resolver
              </button>
            ) : null}
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
