import { FormEvent, useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import { MetaPayload, Order, Product } from "../types";
import { SectionCard } from "../components/SectionCard";

function money(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [meta, setMeta] = useState<MetaPayload>({ categories: [], suppliers: [] });
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [form, setForm] = useState({
    orderType: "SUPPLIER",
    supplierId: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    productId: "",
    quantity: 1,
    unitCost: 1,
    sendEmail: true,
    sendWhatsapp: false,
    notes: ""
  });

  async function load() {
    const [ordersData, productsData, metaData] = await Promise.all([
      apiRequest<Order[]>("/orders"),
      apiRequest<Product[]>("/products"),
      apiRequest<MetaPayload>("/products/meta")
    ]);

    setOrders(ordersData);
    setProducts(productsData);
    setMeta(metaData);
    setForm((current) => ({
      ...current,
      supplierId: current.supplierId || metaData.suppliers[0]?.id || "",
      productId: current.productId || productsData[0]?.id || ""
    }));
  }

  useEffect(() => {
    load().catch((reason: Error) => setError(reason.message));
  }, []);

  const selectedProduct = products.find((product) => product.id === form.productId);
  const total = Number(form.quantity || 0) * Number(form.unitCost || 0);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setMessage(null);

    try {
      await apiRequest("/orders", {
        method: "POST",
        body: JSON.stringify({
          supplierId: form.supplierId,
          orderType: form.orderType,
          contactName: form.contactName || undefined,
          contactEmail: form.contactEmail || undefined,
          contactPhone: form.contactPhone || undefined,
          sendEmail: form.sendEmail,
          sendWhatsapp: form.sendWhatsapp,
          notes: form.notes,
          status: "DRAFT",
          items: [
            {
              productId: form.productId,
              quantity: Number(form.quantity),
              unitCost: Number(form.unitCost)
            }
          ]
        })
      });

      setForm((current) => ({
        ...current,
        contactName: "",
        contactEmail: "",
        contactPhone: "",
        quantity: 1,
        unitCost: 1,
        notes: ""
      }));
      setMessage("Pedido criado com sucesso.");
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
        <SectionCard title="Novo pedido" subtitle="Registre venda de cliente ou pedido para fornecedor">
          <form className="form-grid" onSubmit={handleSubmit}>
            <label>
              Tipo de pedido
              <select
                value={form.orderType}
                onChange={(event) => setForm({ ...form, orderType: event.target.value })}
              >
                <option value="SUPPLIER">Compra com fornecedor</option>
                <option value="CUSTOMER">Pedido de cliente</option>
              </select>
            </label>
            <label>
              Fornecedor base
              <select
                value={form.supplierId}
                onChange={(event) => setForm({ ...form, supplierId: event.target.value })}
              >
                {meta.suppliers.map((supplier) => (
                  <option key={supplier.id} value={supplier.id}>
                    {supplier.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Nome do cliente ou fornecedor
              <input
                value={form.contactName}
                onChange={(event) => setForm({ ...form, contactName: event.target.value })}
              />
            </label>
            <label>
              E-mail para enviar nota
              <input
                type="email"
                value={form.contactEmail}
                onChange={(event) => setForm({ ...form, contactEmail: event.target.value })}
              />
            </label>
            <label>
              WhatsApp
              <input
                value={form.contactPhone}
                onChange={(event) => setForm({ ...form, contactPhone: event.target.value })}
              />
            </label>
            <label>
              Produto
              <select
                value={form.productId}
                onChange={(event) => {
                  const product = products.find((item) => item.id === event.target.value);
                  setForm({ ...form, productId: event.target.value, unitCost: product?.cost ?? form.unitCost });
                }}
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
                min="1"
                value={form.quantity}
                onChange={(event) => setForm({ ...form, quantity: Number(event.target.value) })}
              />
            </label>
            <label>
              Valor unitario
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.unitCost}
                onChange={(event) => setForm({ ...form, unitCost: Number(event.target.value) })}
              />
            </label>
            <div className="form-grid__full product-summary">
              <strong>{selectedProduct?.name ?? "Selecione um produto"}</strong>
              <span>Total do pedido: {money(total)}</span>
              {form.sendWhatsapp ? (
                <span>Envio por WhatsApp sera marcado para automacao quando o provedor estiver configurado.</span>
              ) : null}
            </div>
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={form.sendEmail}
                onChange={(event) => setForm({ ...form, sendEmail: event.target.checked })}
              />
              Enviar nota do pedido por e-mail
            </label>
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={form.sendWhatsapp}
                onChange={(event) => setForm({ ...form, sendWhatsapp: event.target.checked })}
              />
              Marcar para envio no WhatsApp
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
              Criar pedido
            </button>
          </form>
        </SectionCard>

        <SectionCard title="Pedidos registrados" subtitle="Compras de fornecedor e pedidos de clientes">
          <div className="stack gap-12">
            {orders.map((order) => (
              <article className="order-card" key={order.id}>
                <div className="order-card__header">
                  <div>
                    <strong>{order.code}</strong>
                    <p>{order.contactName || order.supplier}</p>
                    <small>{order.orderType === "CUSTOMER" ? "Cliente" : "Fornecedor"}</small>
                  </div>
                  <span className="status-pill ok">{order.status}</span>
                </div>
                <ul className="mini-list">
                  {order.items.map((item) => (
                    <li key={item.id}>
                      {item.productName} - {item.quantity} un - {money(item.unitCost)}
                    </li>
                  ))}
                </ul>
                <div className="order-card__footer">
                  <small>{new Date(order.createdAt).toLocaleString("pt-BR")}</small>
                  <strong>{money(order.total)}</strong>
                </div>
                <div className="muted-line">
                  {order.emailSentAt ? "Nota enviada por e-mail." : "E-mail nao enviado ou pendente."}
                  {order.whatsappStatus ? ` ${order.whatsappStatus}` : ""}
                </div>
              </article>
            ))}
          </div>
        </SectionCard>
      </section>
    </div>
  );
}
