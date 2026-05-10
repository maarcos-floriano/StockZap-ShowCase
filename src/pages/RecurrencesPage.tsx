import { FormEvent, useEffect, useMemo, useState } from "react";
import { CalendarClock, Pause, Play, RotateCw } from "lucide-react";
import { SectionCard } from "../components/SectionCard";
import { apiRequest } from "../services/api";
import { Product, StockRecurrence } from "../types";

const EMPTY_FORM = {
  name: "",
  productId: "",
  quantity: 1,
  unitCost: 0,
  dayOfMonth: 1,
  notes: ""
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(new Date(value));
}

function formatCurrency(value: number | null) {
  if (value === null) {
    return "Sem custo";
  }

  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

export function RecurrencesPage() {
  const [recurrences, setRecurrences] = useState<StockRecurrence[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function load() {
    const [recurrenceData, productData] = await Promise.all([
      apiRequest<StockRecurrence[]>("/recurrences"),
      apiRequest<Product[]>("/products")
    ]);

    setRecurrences(recurrenceData);
    setProducts(productData);
    setForm((current) => ({
      ...current,
      productId: current.productId || productData[0]?.id || ""
    }));
  }

  useEffect(() => {
    load().catch((reason: Error) => setError(reason.message));
  }, []);

  const metrics = useMemo(() => {
    return recurrences.reduce(
      (accumulator, recurrence) => {
        accumulator.total += 1;
        accumulator.active += recurrence.status === "ACTIVE" ? 1 : 0;
        accumulator.paused += recurrence.status === "PAUSED" ? 1 : 0;
        return accumulator;
      },
      { total: 0, active: 0, paused: 0 }
    );
  }, [recurrences]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      await apiRequest("/recurrences", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          unitCost: form.unitCost ? Number(form.unitCost) : null,
          quantity: Number(form.quantity),
          dayOfMonth: Number(form.dayOfMonth)
        })
      });

      setForm({
        ...EMPTY_FORM,
        productId: products[0]?.id || ""
      });
      setSuccess("Recorrencia criada.");
      await load();
    } catch (reason) {
      setError((reason as Error).message);
    }
  }

  async function updateStatus(id: string, status: "ACTIVE" | "PAUSED" | "CANCELLED") {
    setError(null);
    setSuccess(null);

    try {
      await apiRequest(`/recurrences/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status })
      });
      setSuccess(status === "ACTIVE" ? "Recorrencia ativada." : "Recorrencia atualizada.");
      await load();
    } catch (reason) {
      setError((reason as Error).message);
    }
  }

  async function runNow(id: string) {
    setError(null);
    setSuccess(null);

    try {
      await apiRequest(`/recurrences/${id}/run-now`, { method: "POST" });
      setSuccess("Entrada recorrente executada.");
      await load();
    } catch (reason) {
      setError((reason as Error).message);
    }
  }

  return (
    <div className="stack gap-16">
      {error ? <div className="error-box">{error}</div> : null}
      {success ? <div className="success-box">{success}</div> : null}

      <section className="filters-row">
        <div className="kpi-inline">
          <strong>{metrics.total}</strong>
          <span>recorrencias</span>
        </div>
        <div className="kpi-inline">
          <strong>{metrics.active}</strong>
          <span>ativas</span>
        </div>
        <div className="kpi-inline">
          <strong>{metrics.paused}</strong>
          <span>pausadas</span>
        </div>
      </section>

      <section className="content-grid content-grid--wide">
        <SectionCard title="Recorrencias de estoque" subtitle="Entradas mensais de contratos e fornecedores">
          <table className="data-table">
            <thead>
              <tr>
                <th>Recorrencia</th>
                <th>Produto</th>
                <th>Quantidade</th>
                <th>Custo</th>
                <th>Proxima entrada</th>
                <th>Status</th>
                <th>Acoes</th>
              </tr>
            </thead>
            <tbody>
              {recurrences.map((recurrence) => (
                <tr key={recurrence.id}>
                  <td>
                    <strong>{recurrence.name}</strong>
                    {recurrence.notes ? <span className="muted-line">{recurrence.notes}</span> : null}
                  </td>
                  <td>
                    {recurrence.productName}
                    <span className="muted-line">Saldo atual: {recurrence.productStock} {recurrence.productUnit}</span>
                  </td>
                  <td>{recurrence.quantity} {recurrence.productUnit}</td>
                  <td>{formatCurrency(recurrence.unitCost)}</td>
                  <td>{formatDate(recurrence.nextRunAt)}</td>
                  <td>
                    <span className={`status-pill ${recurrence.status.toLowerCase()}`}>
                      {recurrence.status}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button className="secondary-button icon-button" onClick={() => runNow(recurrence.id)} title="Executar agora">
                        <RotateCw size={15} />
                      </button>
                      {recurrence.status === "ACTIVE" ? (
                        <button className="secondary-button icon-button" onClick={() => updateStatus(recurrence.id, "PAUSED")} title="Pausar">
                          <Pause size={15} />
                        </button>
                      ) : (
                        <button className="secondary-button icon-button" onClick={() => updateStatus(recurrence.id, "ACTIVE")} title="Ativar">
                          <Play size={15} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </SectionCard>

        <SectionCard title="Nova recorrencia" subtitle="Use para entradas previsiveis, como fornecedor mensal">
          <form className="form-grid" onSubmit={handleSubmit}>
            <label className="form-grid__full">
              Nome
              <input
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
              />
            </label>
            <label className="form-grid__full">
              Produto
              <select
                value={form.productId}
                onChange={(event) => setForm({ ...form, productId: event.target.value })}
              >
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Quantidade
              <input
                type="number"
                min={1}
                value={form.quantity}
                onChange={(event) => setForm({ ...form, quantity: Number(event.target.value) })}
              />
            </label>
            <label>
              Dia do mes
              <input
                type="number"
                min={1}
                max={28}
                value={form.dayOfMonth}
                onChange={(event) => setForm({ ...form, dayOfMonth: Number(event.target.value) })}
              />
            </label>
            <label className="form-grid__full">
              Custo unitario
              <input
                type="text"
                inputMode="decimal"
                value={form.unitCost}
                onChange={(event) =>
                  setForm({ ...form, unitCost: Number(event.target.value.replace(",", ".")) || 0 })
                }
              />
            </label>
            <label className="form-grid__full">
              Observacoes
              <textarea
                rows={4}
                value={form.notes}
                onChange={(event) => setForm({ ...form, notes: event.target.value })}
              />
            </label>
            <button type="submit" className="primary-button form-grid__full">
              <CalendarClock size={16} />
              Criar recorrencia
            </button>
          </form>
        </SectionCard>
      </section>
    </div>
  );
}
