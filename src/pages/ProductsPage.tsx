import { FormEvent, useEffect, useMemo, useState } from "react";
import { apiRequest, downloadFile } from "../services/api";
import { MetaPayload, Product } from "../types";
import { SectionCard } from "../components/SectionCard";

const EMPTY_FORM = {
  name: "",
  sku: "",
  unit: "un",
  stock: 0,
  minStock: 0,
  cost: 0,
  price: 0,
  notes: "",
  categoryId: "",
  supplierId: ""
};

function money(value: number | null | undefined) {
  return Number(value ?? 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [meta, setMeta] = useState<MetaPayload>({ categories: [], suppliers: [] });
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [csv, setCsv] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  async function load() {
    const [productsData, metaData] = await Promise.all([
      apiRequest<Product[]>(`/products?search=${encodeURIComponent(search)}&status=${status}`),
      apiRequest<MetaPayload>("/products/meta")
    ]);

    setProducts(productsData);
    setMeta(metaData);
    setForm((current) => ({
      ...current,
      categoryId: current.categoryId || metaData.categories[0]?.id || "",
      supplierId: current.supplierId || metaData.suppliers[0]?.id || ""
    }));
  }

  useEffect(() => {
    load().catch((reason: Error) => setError(reason.message));
  }, [search, status]);

  const totals = useMemo(() => {
    return products.reduce(
      (accumulator, product) => {
        accumulator.stock += product.stock;
        accumulator.critical += product.status === "ok" ? 0 : 1;
        return accumulator;
      },
      { stock: 0, critical: 0 }
    );
  }, [products]);

  function resetForm() {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      categoryId: meta.categories[0]?.id || "",
      supplierId: meta.suppliers[0]?.id || ""
    });
  }

  function editProduct(product: Product) {
    setEditingId(product.id);
    setError(null);
    setMessage(null);
    setForm({
      name: product.name,
      sku: product.sku,
      unit: product.unit,
      stock: product.stock,
      minStock: product.minStock,
      cost: product.cost,
      price: product.price ?? 0,
      notes: product.notes ?? "",
      categoryId: product.categoryId,
      supplierId: product.supplierId ?? ""
    });
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setIsSaving(true);

    try {
      const payload = {
        ...form,
        price: form.price ? Number(form.price) : null,
        cost: Number(form.cost),
        minStock: Number(form.minStock),
        categoryId: form.categoryId || null,
        supplierId: form.supplierId || null
      };

      if (editingId) {
        const { stock: _stock, ...updatePayload } = payload;
        await apiRequest(`/products/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(updatePayload)
        });
        setMessage("Produto atualizado com sucesso.");
      } else {
        await apiRequest("/products", {
          method: "POST",
          body: JSON.stringify({
            ...payload,
            stock: Number(form.stock)
          })
        });
        setMessage("Produto criado com sucesso.");
      }

      resetForm();
      await load();
    } catch (reason) {
      setError((reason as Error).message);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(product: Product) {
    const confirmed = window.confirm(`Arquivar ${product.name}? Ele sai do catalogo, mas o historico permanece.`);
    if (!confirmed) {
      return;
    }

    try {
      setError(null);
      setMessage(null);
      await apiRequest(`/products/${product.id}`, { method: "DELETE" });
      setMessage("Produto arquivado com sucesso.");
      await load();
    } catch (reason) {
      setError((reason as Error).message);
    }
  }

  async function handleCatalogDownload() {
    try {
      await downloadFile(
        "/products/catalog.csv",
        `catalogo-stockzap-${new Date().toISOString().slice(0, 10)}.csv`
      );
    } catch (reason) {
      setError((reason as Error).message);
    }
  }

  async function handleCsvImport(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setMessage(null);

    try {
      const result = await apiRequest<{ created: number; skipped: number }>("/products/import-csv", {
        method: "POST",
        body: JSON.stringify({ csv })
      });
      setCsv("");
      setMessage(`Importacao concluida: ${result.created} criados, ${result.skipped} ignorados por SKU duplicado.`);
      await load();
    } catch (reason) {
      setError((reason as Error).message);
    }
  }

  return (
    <div className="stack gap-16">
      {error ? <div className="error-box">{error}</div> : null}
      {message ? <div className="success-box">{message}</div> : null}

      <section className="filters-row">
        <input
          className="search-input"
          placeholder="Buscar por nome ou SKU"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <div className="segmented">
          {["all", "ok", "baixo", "zerado"].map((item) => (
            <button
              key={item}
              className={status === item ? "active" : ""}
              onClick={() => setStatus(item)}
            >
              {item === "all" ? "Todos" : item}
            </button>
          ))}
        </div>
        <div className="kpi-inline">
          <strong>{products.length}</strong>
          <span>produtos visiveis</span>
        </div>
        <div className="kpi-inline">
          <strong>{totals.stock}</strong>
          <span>unidades em saldo</span>
        </div>
        <div className="kpi-inline">
          <strong>{totals.critical}</strong>
          <span>itens criticos</span>
        </div>
      </section>

      <section className="content-grid content-grid--wide">
        <SectionCard
          title="Catalogo"
          subtitle="Passe o mouse no produto para ver as ultimas movimentacoes"
          action={
            <button className="secondary-button" onClick={handleCatalogDownload}>
              Baixar catalogo
            </button>
          }
        >
          <table className="data-table">
            <thead>
              <tr>
                <th>Produto</th>
                <th>SKU</th>
                <th>Categoria</th>
                <th>Saldo</th>
                <th>Minimo</th>
                <th>Status</th>
                <th>Acoes</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="product-row">
                  <td>
                    <strong>{product.name}</strong>
                    <div className="product-tooltip">
                      <strong>Ultimas movimentacoes</strong>
                      {product.recentMovements?.length ? (
                        product.recentMovements.map((movement) => (
                          <span key={movement.id}>
                            {new Date(movement.createdAt).toLocaleDateString("pt-BR")} - {movement.type}{" "}
                            {movement.quantity} un
                          </span>
                        ))
                      ) : (
                        <span>Nenhuma movimentacao registrada.</span>
                      )}
                    </div>
                  </td>
                  <td>{product.sku}</td>
                  <td>{product.category}</td>
                  <td>{product.stock}</td>
                  <td>{product.minStock}</td>
                  <td>
                    <span className={`status-pill ${product.status}`}>{product.status}</span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button className="secondary-button" onClick={() => editProduct(product)}>
                        Editar
                      </button>
                      <button className="secondary-button danger-button" onClick={() => handleDelete(product)}>
                        Arquivar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </SectionCard>

        <div className="stack gap-16">
          <SectionCard
            title={editingId ? "Editar produto" : "Novo produto"}
            subtitle={editingId ? "Ajuste SKU, minimo, categoria, fornecedor e precos" : "Cadastro rapido"}
          >
            <form className="form-grid" onSubmit={handleSubmit}>
              <label>
                Nome
                <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
              </label>
              <label>
                SKU
                <input
                  placeholder="Deixe em branco para gerar automaticamente"
                  value={form.sku}
                  onChange={(event) => setForm({ ...form, sku: event.target.value })}
                />
              </label>
              {!editingId ? (
                <label>
                  Saldo inicial
                  <input
                    type="number"
                    value={form.stock}
                    onChange={(event) => setForm({ ...form, stock: Number(event.target.value) })}
                  />
                </label>
              ) : null}
              <label>
                Estoque minimo
                <input
                  type="number"
                  value={form.minStock}
                  onChange={(event) => setForm({ ...form, minStock: Number(event.target.value) })}
                />
              </label>
              <label>
                Categoria
                <select
                  value={form.categoryId}
                  onChange={(event) => setForm({ ...form, categoryId: event.target.value })}
                >
                  {meta.categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Fornecedor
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
                Custo
                <input
                  type="number"
                  step="0.01"
                  value={form.cost}
                  onChange={(event) => setForm({ ...form, cost: Number(event.target.value) })}
                />
              </label>
              <label>
                Preco
                <input
                  type="number"
                  step="0.01"
                  value={form.price}
                  onChange={(event) => setForm({ ...form, price: Number(event.target.value) })}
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
              <div className="form-grid__full table-actions">
                <button type="submit" className="primary-button" disabled={isSaving}>
                  {isSaving ? "Salvando..." : editingId ? "Atualizar produto" : "Salvar produto"}
                </button>
                {editingId ? (
                  <button type="button" className="secondary-button" onClick={resetForm}>
                    Cancelar edicao
                  </button>
                ) : null}
              </div>
            </form>
          </SectionCard>

          <SectionCard title="Importar CSV" subtitle="Cole uma planilha exportada do sistema antigo">
            <form className="stack gap-12" onSubmit={handleCsvImport}>
              <textarea
                rows={8}
                placeholder={"Nome;SKU;Saldo;Minimo;Custo;Preco;Categoria;Fornecedor\nCaderno;CAD-001;100;10;12,50;25,00;Papelaria;Fornecedor A"}
                value={csv}
                onChange={(event) => setCsv(event.target.value)}
              />
              <small className="muted-line">
                Cabecalhos aceitos: Nome, SKU, Saldo, Minimo, Custo, Preco, Categoria e Fornecedor.
              </small>
              <button className="primary-button" type="submit">
                Importar produtos
              </button>
            </form>
          </SectionCard>
        </div>
      </section>
    </div>
  );
}
