import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import { DashboardSummary } from "../types";
import { MetricCard } from "../components/MetricCard";
import { SectionCard } from "../components/SectionCard";

export function DashboardPage() {
  const [data, setData] = useState<DashboardSummary | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiRequest<DashboardSummary>("/dashboard/summary")
      .then(setData)
      .catch((reason: Error) => setError(reason.message));
  }, []);

  if (error) {
    return <div className="error-box">{error}</div>;
  }

  if (!data) {
    return <div className="loading-state">Carregando dashboard...</div>;
  }

  return (
    <div className="stack gap-16">
      <section className="metrics-grid">
        <MetricCard label="Produtos" value={data.metrics.products} hint="base ativa no catálogo" />
        <MetricCard
          label="Estoque baixo"
          value={data.metrics.lowStock}
          hint="itens para repor"
          tone="warning"
        />
        <MetricCard
          label="Saídas hoje"
          value={data.metrics.todayOutputs}
          hint="movimentações de venda/perda"
        />
        <MetricCard
          label="Valor em estoque"
          value={data.metrics.inventoryValueLabel}
          hint="custo total aproximado"
        />
      </section>

      <section className="content-grid">
        <SectionCard title="Produtos recentes" subtitle="Visão rápida do que mais importa agora">
          <table className="data-table">
            <thead>
              <tr>
                <th>Produto</th>
                <th>Categoria</th>
                <th>Fornecedor</th>
                <th>Saldo</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.recentProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>{product.supplier}</td>
                  <td>{product.stock}</td>
                  <td>
                    <span className={`status-pill ${product.status}`}>{product.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </SectionCard>

        <SectionCard title="Alertas ativos" subtitle="Os que mais pedem atenção">
          <div className="stack gap-12">
            {data.activeAlerts.map((alert) => (
              <article key={alert.id} className={`alert-row ${alert.severity}`}>
                <div>
                  <strong>{alert.title}</strong>
                  <p>{alert.message}</p>
                </div>
                <small>{new Date(alert.createdAt).toLocaleString("pt-BR")}</small>
              </article>
            ))}
          </div>
        </SectionCard>
      </section>

      <section className="content-grid">
        <SectionCard title="Top categorias" subtitle="Participação pelo saldo atual">
          <div className="stack gap-12">
            {data.categoryCoverage.map((item) => (
              <div key={item.name} className="bar-row">
                <span>{item.name}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${item.pct}%` }} />
                </div>
                <small>{item.stock} un</small>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Feed operacional" subtitle="Movimentações e conversas recentes">
          <div className="dual-feed">
            <div className="stack gap-10">
              <span className="section-label">Movimentações</span>
              {data.movementFeed.map((item) => (
                <div key={item.id} className="feed-row">
                  <strong>{item.productName}</strong>
                  <p>
                    {item.type} / {item.reason} / {item.quantity} un
                  </p>
                </div>
              ))}
            </div>
            <div className="stack gap-10">
              <span className="section-label">WhatsApp</span>
              {data.conversationFeed.map((item) => (
                <div key={item.id} className="feed-row">
                  <strong>{item.contactName ?? item.phone}</strong>
                  <p>{item.lastMessage}</p>
                </div>
              ))}
            </div>
          </div>
        </SectionCard>
      </section>
    </div>
  );
}
