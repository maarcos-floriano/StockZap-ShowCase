import { useEffect, useState } from "react";
import { MetricCard } from "../components/MetricCard";
import { SectionCard } from "../components/SectionCard";
import { apiRequest } from "../services/api";

type BillingPayload = {
  tenant: {
    id: string;
    name: string;
    email: string;
    status: string;
  } | null;
  subscription: {
    id: string;
    provider: string;
    planCode: "STARTER" | "PRO" | "BUSINESS";
    planName: string;
    status: string;
    amount?: string | null;
    currency: string;
    aiMessagesLimit: number;
    currentPeriodEnd?: string | null;
  } | null;
  plan: {
    code: "STARTER" | "PRO" | "BUSINESS";
    name: string;
    price: number;
    features: string[];
    userLimit: number | null;
    whatsappEnabled: boolean;
    alertsEnabled: boolean;
    prioritySupport: boolean;
    customization: boolean;
    productLimit: number | null;
  };
  aiUsage: {
    period: string;
    used: number;
    limit: number;
    remaining: number;
  };
  productsUsage: {
    used: number;
    limit: number | null;
    remaining: number | null;
  };
  availablePlans: Array<{
    code: "STARTER" | "PRO" | "BUSINESS";
    name: string;
    price: number;
    aiMessagesLimit: number;
    productLimit: number | null;
    features: string[];
  }>;
};

const PAYMENT_LINKS = {
  STARTER: "https://pay.cakto.com.br/3235yjb_870765",
  PRO: "https://pay.cakto.com.br/3c6aggf_870771",
  BUSINESS: "https://pay.cakto.com.br/jtmmy4x_870770"
};

export function BillingPage() {
  const [billing, setBilling] = useState<BillingPayload | null>(null);

  useEffect(() => {
    apiRequest<BillingPayload>("/billing/me").then(setBilling);
  }, []);

  const amount = billing?.subscription?.amount
    ? Number(billing.subscription.amount).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
    : "A definir";

  return (
    <div className="stack gap-16">
      <div className="metrics-grid">
        <MetricCard label="Conta" value={billing?.tenant?.status ?? "..."} hint={billing?.tenant?.name ?? "Carregando"} />
        <MetricCard label="Plano" value={billing?.plan?.name ?? "..."} hint={billing?.subscription?.status ?? "Carregando"} />
        <MetricCard label="Valor" value={amount} hint="Cobranca mensal" />
        <MetricCard
          label="Mensagens IA"
          value={billing?.aiUsage ? `${billing.aiUsage.used}/${billing.aiUsage.limit}` : "--"}
          hint={billing?.aiUsage ? `${billing.aiUsage.remaining} restantes; renova no proximo mes` : "Uso mensal"}
        />
        <MetricCard
          label="Produtos"
          value={
            billing?.productsUsage
              ? `${billing.productsUsage.used}/${billing.productsUsage.limit ?? "ilimitado"}`
              : "--"
          }
          hint={
            billing?.productsUsage?.limit
              ? `${billing.productsUsage.remaining} cadastros restantes no plano`
              : "Sem limite de cadastro"
          }
        />
      </div>

      <SectionCard title="Minha assinatura" subtitle="Dados que chegam da plataforma de pagamento.">
        <table className="data-table">
          <tbody>
            <tr>
              <th>Cliente</th>
              <td>{billing?.tenant?.name}</td>
            </tr>
            <tr>
              <th>E-mail financeiro</th>
              <td>{billing?.tenant?.email}</td>
            </tr>
            <tr>
              <th>Provedor</th>
              <td>{billing?.subscription?.provider ?? "Kirvano"}</td>
            </tr>
            <tr>
              <th>Status</th>
              <td>{billing?.subscription?.status ?? "Sem assinatura"}</td>
            </tr>
            <tr>
              <th>Periodo de uso IA</th>
              <td>{billing?.aiUsage?.period}</td>
            </tr>
            <tr>
              <th>Recursos inclusos</th>
              <td>{billing?.plan?.features.join(", ")}</td>
            </tr>
            <tr>
              <th>Aviso de limite IA</th>
              <td>
                As mensagens contam quando o cliente ou funcionarios enviam mensagens pelo WhatsApp. Ao atingir o
                limite, o WhatsApp IA pausa ate renovar no proximo mes ou ate fazer upgrade.
              </td>
            </tr>
          </tbody>
        </table>
      </SectionCard>

      <SectionCard title="Planos StockZap" subtitle="O Pro e o plano principal para vender o WhatsApp IA.">
        <table className="data-table">
          <thead>
            <tr>
              <th>Plano</th>
              <th>Valor</th>
              <th>Mensagens IA</th>
              <th>Produtos</th>
              <th>Inclui</th>
              <th>Upgrade</th>
            </tr>
          </thead>
          <tbody>
            {billing?.availablePlans.map((plan) => (
              <tr key={plan.code}>
                <td>
                  <strong>{plan.name}</strong>
                  {plan.code === billing.plan.code ? <small className="muted-line">Plano atual</small> : null}
                </td>
                <td>{plan.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}/mes</td>
                <td>{plan.aiMessagesLimit.toLocaleString("pt-BR")}</td>
                <td>{plan.productLimit ?? "Ilimitado"}</td>
                <td>{plan.features.join(", ")}</td>
                <td>
                  {plan.code === billing.plan.code ? (
                    <span className="status-pill ok">Atual</span>
                  ) : (
                    <a className="secondary-button" href={PAYMENT_LINKS[plan.code]} target="_blank" rel="noreferrer">
                      Fazer upgrade
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>
    </div>
  );
}
