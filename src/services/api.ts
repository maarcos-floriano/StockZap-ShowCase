import {
  AlertItem,
  ConversationDetails,
  ConversationListItem,
  DashboardSummary,
  MetaPayload,
  Movement,
  Order,
  Product,
  StockRecurrence,
  User
} from "../types";

const TOKEN_KEY = "stockzap.showcase.token";

type RequestOptions = RequestInit & {
  token?: string | null;
};

type TeamUser = User & {
  active: boolean;
};

const currentUser: User = {
  id: "usr-demo-owner",
  name: "Marcos Floriano",
  email: "demo@stockzap.ai",
  role: "OWNER",
  phone: "5511999999999",
  tenantId: "tenant-demo",
  forcePasswordChange: false
};

const adminUser: User = {
  id: "usr-platform-admin",
  name: "Admin StockZap",
  email: "admin@stockzap.ai",
  role: "PLATFORM_ADMIN",
  tenantId: null,
  forcePasswordChange: false
};

const meta: MetaPayload = {
  categories: [
    { id: "cat-bebidas", name: "Bebidas" },
    { id: "cat-papelaria", name: "Papelaria" },
    { id: "cat-acessorios", name: "Acessorios" }
  ],
  suppliers: [
    { id: "sup-norte", name: "Fornecedor Norte" },
    { id: "sup-modelo", name: "Distribuidora Modelo" },
    { id: "sup-local", name: "Fornecedor Local" }
  ]
};

let products: Product[] = [
  {
    id: "prd-caderno",
    name: "Caderno Universitario",
    sku: "CAD-001",
    unit: "un",
    stock: 95,
    minStock: 25,
    cost: 12.5,
    price: 24.9,
    notes: "Produto com alto giro no WhatsApp.",
    categoryId: "cat-papelaria",
    category: "Papelaria",
    supplierId: "sup-modelo",
    supplier: "Distribuidora Modelo",
    status: "ok",
    recentMovements: [
      {
        id: "mv-1",
        type: "EXIT",
        reason: "SALE",
        quantity: 10,
        notes: "Venda informada pelo WhatsApp",
        createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
        userName: "IA WhatsApp"
      }
    ]
  },
  {
    id: "prd-cafe",
    name: "Cafe Premium 500g",
    sku: "CAF-500",
    unit: "un",
    stock: 12,
    minStock: 20,
    cost: 18.2,
    price: 34.9,
    categoryId: "cat-bebidas",
    category: "Bebidas",
    supplierId: "sup-norte",
    supplier: "Fornecedor Norte",
    status: "baixo",
    recentMovements: []
  },
  {
    id: "prd-garrafa",
    name: "Garrafa Termica 1L",
    sku: "GAR-1L",
    unit: "un",
    stock: 0,
    minStock: 8,
    cost: 42,
    price: 79.9,
    categoryId: "cat-acessorios",
    category: "Acessorios",
    supplierId: "sup-local",
    supplier: "Fornecedor Local",
    status: "zerado",
    recentMovements: []
  }
];

let movements: Movement[] = [
  {
    id: "mov-001",
    type: "EXIT",
    reason: "SALE",
    quantity: 10,
    channel: "WHATSAPP",
    createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    productName: "Caderno Universitario",
    userName: "IA WhatsApp"
  },
  {
    id: "mov-002",
    type: "ENTRY",
    reason: "PURCHASE",
    quantity: 30,
    channel: "WEB",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    productName: "Cafe Premium 500g",
    userName: "Marcos Floriano"
  }
];

let alerts: AlertItem[] = [
  {
    id: "alt-cafe",
    title: "Cafe Premium 500g abaixo do minimo",
    message: "Restam 12 unidades. Minimo configurado: 20.",
    severity: "LOW",
    status: "OPEN",
    productName: "Cafe Premium 500g",
    createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString()
  },
  {
    id: "alt-garrafa",
    title: "Garrafa Termica 1L zerado",
    message: "Produto sem saldo. Sugestao: repor com prioridade.",
    severity: "OUT",
    status: "OPEN",
    productName: "Garrafa Termica 1L",
    createdAt: new Date(Date.now() - 1000 * 60 * 140).toISOString()
  }
];

let teamUsers: TeamUser[] = [
  { ...currentUser, active: true },
  {
    id: "usr-operador",
    name: "Operador Loja",
    email: "operador@empresa.demo",
    role: "OPERATOR",
    phone: "5511888888888",
    tenantId: "tenant-demo",
    forcePasswordChange: false,
    active: true
  }
];

let tickets = [
  {
    id: "tic-001",
    subject: "Ajustar acesso do operador",
    message: "Usuario precisa trocar o telefone vinculado ao WhatsApp.",
    priority: "NORMAL",
    status: "OPEN",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString()
  }
];

let orders: Order[] = [
  {
    id: "ord-001",
    code: "PO-20260510-101",
    orderType: "SUPPLIER",
    contactName: "Fornecedor Norte",
    contactEmail: "compras@fornecedor.demo",
    contactPhone: "5511777777777",
    sendWhatsapp: true,
    whatsappStatus: "Agendado",
    supplier: "Fornecedor Norte",
    status: "SENT",
    total: 546,
    notes: "Pedido sugerido por alerta de estoque baixo.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    items: [{ id: "item-1", productName: "Cafe Premium 500g", quantity: 30, unitCost: 18.2 }]
  }
];

let recurrences: StockRecurrence[] = [
  {
    id: "rec-001",
    name: "Reposicao mensal de cadernos",
    productId: "prd-caderno",
    productName: "Caderno Universitario",
    productUnit: "un",
    productStock: 95,
    quantity: 30,
    unitCost: 12.5,
    frequency: "MONTHLY",
    dayOfMonth: 5,
    nextRunAt: new Date(2026, 5, 5, 8).toISOString(),
    status: "ACTIVE",
    notes: "Contrato mensal com fornecedor.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15).toISOString()
  }
];

const conversations: ConversationDetails[] = [
  {
    id: "conv-001",
    phone: "5511999999999",
    contactName: "Marcos Loja",
    messages: [
      {
        id: "msg-1",
        author: "USER",
        text: "Saiu 10 cadernos agora",
        createdAt: new Date(Date.now() - 1000 * 60 * 38).toISOString()
      },
      {
        id: "msg-2",
        author: "BOT",
        text: "Movimentacao registrada. Caderno Universitario: saldo 95 un.",
        createdAt: new Date(Date.now() - 1000 * 60 * 37).toISOString()
      }
    ]
  }
];

const plans = [
  {
    code: "STARTER",
    name: "Starter",
    price: 97,
    aiMessagesLimit: 500,
    productLimit: 100,
    features: ["Painel web", "Estoque", "Historico", "Comandos IA limitados"]
  },
  {
    code: "PRO",
    name: "Pro",
    price: 197,
    aiMessagesLimit: 5000,
    productLimit: 1000,
    features: ["WhatsApp IA", "Alertas", "Consultas", "Movimentacoes automaticas"]
  },
  {
    code: "BUSINESS",
    name: "Business",
    price: 497,
    aiMessagesLimit: 20000,
    productLimit: null,
    features: ["Multiusuario", "Suporte prioritario", "Personalizacao", "Limites ampliados"]
  }
] as const;

function sleep() {
  return new Promise((resolve) => window.setTimeout(resolve, 180));
}

function parseBody(options: RequestOptions) {
  if (!options.body || typeof options.body !== "string") {
    return {};
  }

  return JSON.parse(options.body) as Record<string, unknown>;
}

function productStatus(stock: number, minStock: number): "ok" | "baixo" | "zerado" {
  if (stock <= 0) return "zerado";
  if (stock <= minStock) return "baixo";
  return "ok";
}

function refreshProduct(product: Product): Product {
  return {
    ...product,
    status: productStatus(product.stock, product.minStock),
    category: meta.categories.find((category) => category.id === product.categoryId)?.name ?? "Geral",
    supplier: meta.suppliers.find((supplier) => supplier.id === product.supplierId)?.name ?? "Sem fornecedor"
  };
}

function dashboardSummary(): DashboardSummary {
  const activeAlerts = alerts.filter((alert) => alert.status === "OPEN");
  const inventoryValue = products.reduce((total, product) => total + product.stock * product.cost, 0);
  const categories = meta.categories.map((category) => {
    const stock = products
      .filter((product) => product.categoryId === category.id)
      .reduce((total, product) => total + product.stock, 0);
    const totalStock = Math.max(products.reduce((total, product) => total + product.stock, 0), 1);
    return { name: category.name, stock, pct: Math.round((stock / totalStock) * 100) };
  });

  return {
    metrics: {
      products: products.length,
      lowStock: products.filter((product) => product.status !== "ok").length,
      todayOutputs: movements.filter((movement) => movement.type === "EXIT").length,
      inventoryValue,
      inventoryValueLabel: inventoryValue.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
    },
    recentProducts: products.slice(0, 5).map((product) => ({
      id: product.id,
      name: product.name,
      category: product.category,
      supplier: product.supplier,
      stock: product.stock,
      minStock: product.minStock,
      status: product.status
    })),
    activeAlerts,
    categoryCoverage: categories,
    movementFeed: movements.slice(0, 5),
    conversationFeed: conversationList()
  };
}

function conversationList(): ConversationListItem[] {
  return conversations.map((conversation) => {
    const last = conversation.messages[conversation.messages.length - 1];
    return {
      id: conversation.id,
      phone: conversation.phone,
      contactName: conversation.contactName,
      lastMessage: last?.text ?? "",
      updatedAt: last?.createdAt ?? new Date().toISOString()
    };
  });
}

function publicProducts(path: string) {
  const url = new URL(path, "https://showcase.local");
  const search = url.searchParams.get("search")?.toLowerCase() ?? "";
  const status = url.searchParams.get("status") ?? "all";

  return products.filter((product) => {
    const matchesSearch = !search || product.name.toLowerCase().includes(search) || product.sku.toLowerCase().includes(search);
    const matchesStatus = status === "all" || product.status === status;
    return matchesSearch && matchesStatus;
  });
}

async function mockResponse<T>(path: string, options: RequestOptions): Promise<T> {
  await sleep();
  const method = (options.method ?? "GET").toUpperCase();
  const route = path.split("?")[0];
  const body = parseBody(options);

  if (route === "/auth/me") return { user: currentUser } as T;
  if (route === "/dashboard/summary") return dashboardSummary() as T;
  if (route === "/alerts/count") return { open: alerts.filter((alert) => alert.status === "OPEN").length } as T;
  if (route === "/products/meta") return meta as T;
  if (route === "/products" && method === "GET") return publicProducts(path) as T;

  if (route === "/products" && method === "POST") {
    const product = refreshProduct({
      id: `prd-${Date.now()}`,
      name: String(body.name ?? "Produto demo"),
      sku: String(body.sku || `DEMO-${Math.floor(Math.random() * 9999)}`),
      unit: String(body.unit ?? "un"),
      stock: Number(body.stock ?? 0),
      minStock: Number(body.minStock ?? 0),
      cost: Number(body.cost ?? 0),
      price: body.price === null ? null : Number(body.price ?? 0),
      notes: String(body.notes ?? ""),
      categoryId: String(body.categoryId || meta.categories[0].id),
      category: "",
      supplierId: String(body.supplierId || meta.suppliers[0].id),
      supplier: "",
      status: "ok",
      recentMovements: []
    });
    products = [product, ...products];
    return product as T;
  }

  if (route.startsWith("/products/") && method === "PUT") {
    const id = route.split("/")[2];
    products = products.map((product) =>
      product.id === id ? refreshProduct({ ...product, ...body, stock: product.stock } as Product) : product
    );
    return products.find((product) => product.id === id) as T;
  }

  if (route.startsWith("/products/") && method === "DELETE") {
    const id = route.split("/")[2];
    products = products.filter((product) => product.id !== id);
    return { ok: true } as T;
  }

  if (route === "/products/import-csv" && method === "POST") {
    return { created: 2, skipped: 0 } as T;
  }

  if (route === "/movements" && method === "GET") return movements as T;
  if (route === "/movements" && method === "POST") {
    const product = products.find((item) => item.id === body.productId);
    if (!product) throw new Error("Produto nao encontrado na demonstracao.");
    const quantity = Number(body.quantity ?? 1);
    const nextStock = body.type === "ENTRY" ? product.stock + quantity : product.stock - quantity;
    if (nextStock < 0) throw new Error("Estoque nao pode ficar negativo.");
    products = products.map((item) => (item.id === product.id ? refreshProduct({ ...item, stock: nextStock }) : item));
    const movement: Movement = {
      id: `mov-${Date.now()}`,
      type: String(body.type),
      reason: String(body.reason),
      quantity,
      notes: String(body.notes ?? ""),
      channel: "WEB",
      createdAt: new Date().toISOString(),
      productName: product.name,
      userName: currentUser.name
    };
    movements = [movement, ...movements];
    return { ok: true } as T;
  }

  if (route === "/alerts") return alerts as T;
  if (route.startsWith("/alerts/") && route.endsWith("/resolve")) {
    const id = route.split("/")[2];
    alerts = alerts.map((alert) => alert.id === id ? { ...alert, status: "RESOLVED", resolvedAt: new Date().toISOString() } : alert);
    return { ok: true } as T;
  }
  if (route === "/alerts/resolved" && method === "DELETE") {
    const before = alerts.length;
    alerts = alerts.filter((alert) => alert.status !== "RESOLVED");
    return { deleted: before - alerts.length } as T;
  }

  if (route === "/orders" && method === "GET") return orders as T;
  if (route === "/orders" && method === "POST") {
    const order: Order = {
      id: `ord-${Date.now()}`,
      code: `PO-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}`,
      supplier: meta.suppliers.find((supplier) => supplier.id === body.supplierId)?.name ?? "Fornecedor demo",
      status: "DRAFT",
      total: 0,
      notes: String(body.notes ?? ""),
      createdAt: new Date().toISOString(),
      items: []
    };
    orders = [order, ...orders];
    return order as T;
  }

  if (route === "/conversations") return conversationList() as T;
  if (route.startsWith("/conversations/") && route !== "/conversations/simulate") {
    return conversations.find((conversation) => conversation.id === route.split("/")[2]) as T;
  }
  if (route === "/conversations/simulate") {
    conversations[0].messages.push({
      id: `msg-${Date.now()}`,
      author: "USER",
      text: String(body.text ?? "Mensagem demo"),
      createdAt: new Date().toISOString()
    });
    conversations[0].messages.push({
      id: `msg-${Date.now()}-bot`,
      author: "BOT",
      text: "Entendi. Na versao publica essa resposta e mockada, mas no produto real a IA aciona tools seguras.",
      createdAt: new Date().toISOString()
    });
    return conversations[0] as T;
  }

  if (route === "/recurrences" && method === "GET") return recurrences as T;
  if (route === "/recurrences" && method === "POST") {
    const product = products.find((item) => item.id === body.productId) ?? products[0];
    const recurrence: StockRecurrence = {
      id: `rec-${Date.now()}`,
      name: String(body.name ?? "Recorrencia demo"),
      productId: product.id,
      productName: product.name,
      productUnit: product.unit,
      productStock: product.stock,
      quantity: Number(body.quantity ?? 1),
      unitCost: Number(body.unitCost ?? product.cost),
      frequency: "MONTHLY",
      dayOfMonth: Number(body.dayOfMonth ?? 1),
      nextRunAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(),
      status: "ACTIVE",
      notes: String(body.notes ?? ""),
      createdAt: new Date().toISOString()
    };
    recurrences = [recurrence, ...recurrences];
    return recurrence as T;
  }
  if (route.startsWith("/recurrences/") && route.endsWith("/run-now")) return { ok: true } as T;
  if (route.startsWith("/recurrences/") && method === "PATCH") {
    const id = route.split("/")[2];
    recurrences = recurrences.map((recurrence) => recurrence.id === id ? { ...recurrence, ...body } as StockRecurrence : recurrence);
    return recurrences.find((recurrence) => recurrence.id === id) as T;
  }

  if (route === "/users" && method === "GET") return teamUsers as T;
  if (route === "/users" && method === "POST") {
    const user: TeamUser = {
      id: `usr-${Date.now()}`,
      name: String(body.name),
      email: String(body.email),
      phone: body.phone ? String(body.phone) : undefined,
      role: String(body.role ?? "OPERATOR"),
      tenantId: "tenant-demo",
      forcePasswordChange: true,
      active: true
    };
    teamUsers = [user, ...teamUsers];
    return user as T;
  }
  if (route.startsWith("/users/") && method === "PATCH") {
    const id = route.split("/")[2];
    teamUsers = teamUsers.map((user) => user.id === id ? { ...user, ...body } as TeamUser : user);
    return teamUsers.find((user) => user.id === id) as T;
  }

  if (route === "/support/tickets" && method === "GET") return tickets as T;
  if (route === "/support/tickets" && method === "POST") {
    const ticket = {
      id: `tic-${Date.now()}`,
      subject: String(body.subject),
      message: String(body.message),
      priority: String(body.priority ?? "NORMAL"),
      status: "OPEN",
      createdAt: new Date().toISOString()
    };
    tickets = [ticket, ...tickets];
    return ticket as T;
  }

  if (route === "/billing/me") {
    return {
      tenant: { id: "tenant-demo", name: "Empresa Demo", email: "financeiro@empresa.demo", status: "ACTIVE" },
      subscription: {
        id: "sub-demo",
        provider: "Mock Payments",
        planCode: "PRO",
        planName: "Pro",
        status: "ACTIVE",
        amount: "197",
        currency: "BRL",
        aiMessagesLimit: 5000,
        currentPeriodEnd: new Date(Date.now() + 1000 * 60 * 60 * 24 * 20).toISOString()
      },
      plan: {
        code: "PRO",
        name: "Pro",
        price: 197,
        features: plans[1].features,
        userLimit: 1,
        whatsappEnabled: true,
        alertsEnabled: true,
        prioritySupport: false,
        customization: false,
        productLimit: 1000
      },
      aiUsage: { period: "2026-05", used: 842, limit: 5000, remaining: 4158 },
      productsUsage: { used: products.length, limit: 1000, remaining: 1000 - products.length },
      availablePlans: plans
    } as T;
  }

  if (route === "/admin/overview") {
    return { tenants: 8, activeSubscriptions: 6, openTickets: tickets.length, activeUsers: teamUsers.length + 12 } as T;
  }
  if (route === "/admin/tenants" && method === "GET") {
    return [
      { id: "tenant-demo", name: "Empresa Demo", email: "financeiro@empresa.demo", phone: "5511999999999", status: "ACTIVE", users: 2, products: products.length, tickets: tickets.length, subscription: { id: "sub-demo", provider: "Mock", status: "ACTIVE", planCode: "PRO", planName: "Pro", amount: "197", aiMessagesLimit: 5000 } },
      { id: "tenant-market", name: "Mercado Modelo", email: "admin@mercado.demo", phone: "5511888877777", status: "TRIAL", users: 1, products: 42, tickets: 0, subscription: { id: "sub-market", provider: "Mock", status: "TRIALING", planCode: "STARTER", planName: "Starter", amount: "97", aiMessagesLimit: 500 } }
    ] as T;
  }
  if (route === "/admin/tenants" && method === "POST") {
    return {
      onboarding: { email: String(body.email), temporaryPassword: String(body.temporaryPassword || "StockZap2026!") },
      tenant: { id: `tenant-${Date.now()}`, name: String(body.companyName), email: String(body.email), phone: String(body.phone ?? ""), status: String(body.status ?? "ACTIVE"), users: 1, products: 0, tickets: 0 }
    } as T;
  }
  if (route.startsWith("/admin/tenants/") && method === "GET") {
    return {
      id: "tenant-demo",
      name: "Empresa Demo",
      email: "financeiro@empresa.demo",
      phone: "5511999999999",
      status: "ACTIVE",
      users: teamUsers,
      products: products.length,
      tickets: tickets.length,
      subscriptions: [{ id: "sub-demo", provider: "Mock", status: "ACTIVE", planCode: "PRO", planName: "Pro", amount: "197", aiMessagesLimit: 5000 }],
      _count: { products: products.length, movements: movements.length, supportTickets: tickets.length }
    } as T;
  }
  if (route.includes("/subscription") || route.includes("/admin/tickets/") || route.includes("/admin/users/") || route.startsWith("/admin/tenants/")) {
    return { ok: true, onboarding: { email: String(body.email ?? "demo@stockzap.ai"), temporaryPassword: "StockZap2026!" } } as T;
  }
  if (route === "/admin/tickets") {
    return tickets.map((ticket) => ({
      ...ticket,
      tenant: { name: "Empresa Demo", email: "financeiro@empresa.demo" },
      requester: { name: "Marcos Floriano", email: "demo@stockzap.ai" }
    })) as T;
  }

  return {} as T;
}

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string | null) {
  if (!token) {
    localStorage.removeItem(TOKEN_KEY);
    return;
  }

  localStorage.setItem(TOKEN_KEY, token);
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  return mockResponse<T>(path, options);
}

export async function downloadFile(_path: string, filename: string) {
  const rows = [["Nome", "Valor"], ...products.filter((product) => product.price).map((product) => [product.name, String(product.price)])];
  const csv = rows.map((row) => row.map((value) => `"${value.replace(/"/g, '""')}"`).join(";")).join("\r\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export async function login(email: string, _password: string) {
  const user = email.toLowerCase().includes("admin") ? adminUser : currentUser;
  return {
    token: "mock-showcase-token",
    user
  };
}

export async function changePassword(_currentPassword: string, _newPassword: string) {
  return {
    user: { ...currentUser, forcePasswordChange: false }
  };
}

export async function requestPasswordReset(_email: string) {
  return {
    ok: true,
    message: "Showcase: fluxo simulado. No produto real, um e-mail transacional seria enviado."
  };
}

export async function resetPassword(_token: string, _newPassword: string) {
  return { ok: true };
}
