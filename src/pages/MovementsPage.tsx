import { FormEvent, useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import { Movement, Product } from "../types";
import { SectionCard } from "../components/SectionCard";

export function MovementsPage() {
  const [movements, setMovements] = useState<Movement[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [form, setForm] = useState({
    productId: "",
    type: "ENTRY",
    reason: "PURCHASE",
    quantity: 1,
    notes: ""
  });

  async function load() {
    const [movementsData, productsData] = await Promise.all([
      apiRequest<Movement[]>("/movements"),
      apiRequest<Product[]>("/products")
    ]);

    setMovements(movementsData);
    setProducts(productsData);
    setForm((current) => ({ ...current, productId: current.productId || productsData[0]?.id || "" }));
  }

  useEffect(() => {
    load().catch((reason: Error) => setError(reason.message));
  }, []);

  const selectedProduct = products.find((product) => product.id === form.productId);
  const movementValue = selectedProduct ? selectedProduct.cost * Number(form.quantity || 0) : 0;
  const nextStock = selectedProduct
    ? form.type === "ENTRY"
      ? selectedProduct.stock + Number(form.quantity || 0)
      : selectedProduct.stock - Number(form.quantity || 0)
    : 0;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setMessage(null);

    try {
      await apiRequest("/movements", {
        method: "POST",
        body: JSON.stringify(form)
      });
      setForm((current) => ({ ...current, quantity: 1, notes: "" }));
      setMessage("Movimentacao registrada com sucesso.");
      await load();
    } catch (reason) {
      setError((reason as Error).message);
    }
  }

  return (
    <div className="stack gap-16">
      {error ? <div className="error-box">{error}</div> : null}
      {message ? <div className="success-box">{message}</div> : null}

      <section className="content-grid content-grid--wide">
        <SectionCard title="Movimentacao manual" subtitle="Entrada, saida e ajuste direto pelo painel">
          <form className="form-grid" onSubmit={handleSubmit}>
            <label>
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
              Tipo
              <select
                value={form.type}
                onChange={(event) => setForm({ ...form, type: event.target.value })}
              >
                <option value="ENTRY">Entrada</option>
                <option value="EXIT">Saida</option>
              </select>
            </label>
            <label>
              Motivo
              <select
                value={form.reason}
                onChange={(event) => setForm({ ...form, reason: event.target.value })}
              >
                <option value="PURCHASE">Compra</option>
                <option value="SALE">Venda</option>
                <option value="LOSS">Perda</option>
                <option value="ADJUSTMENT">Ajuste</option>
                <option value="RETURN">Devolucao</option>
                <option value="TRANSFER">Transferencia</option>
              </select>
            </label>
            <label>
              Quantidade
              <input
                type="number"
                min="1"
                value={form.quantity}
                onChange={(event) => setForm({ ...form, quantity: Number(event.target.value) })}
              />
            </label>
            {selectedProduct ? (
              <div className={`form-grid__full product-summary ${nextStock < 0 ? "product-summary--danger" : ""}`}>
                <strong>{selectedProduct.name}</strong>
                <span>
                  Saldo atual: {selectedProduct.stock} {selectedProduct.unit}
                </span>
                <span>
                  Saldo apos movimentacao: {nextStock} {selectedProduct.unit}
                </span>
                <span>Valor estimado: R$ {movementValue.toFixed(2)}</span>
              </div>
            ) : null}
            <label className="form-grid__full">
              Observacao
              <textarea
                rows={4}
                value={form.notes}
                onChange={(event) => setForm({ ...form, notes: event.target.value })}
              />
            </label>
            <button type="submit" className="primary-button form-grid__full">
              Registrar movimentacao
            </button>
          </form>
        </SectionCard>

        <SectionCard title="Historico" subtitle="Ultimas 100 movimentacoes">
          <table className="data-table">
            <thead>
              <tr>
                <th>Data</th>
                <th>Produto</th>
                <th>Tipo</th>
                <th>Motivo</th>
                <th>Qtd.</th>
                <th>Origem</th>
              </tr>
            </thead>
            <tbody>
              {movements.map((movement) => (
                <tr key={movement.id}>
                  <td>{new Date(movement.createdAt).toLocaleString("pt-BR")}</td>
                  <td>{movement.productName}</td>
                  <td>{movement.type}</td>
                  <td>{movement.reason}</td>
                  <td>{movement.quantity}</td>
                  <td>{movement.channel === "WHATSAPP" ? "WhatsApp" : movement.userName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </SectionCard>
      </section>
    </div>
  );
}
