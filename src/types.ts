export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  phone?: string;
  tenantId?: string | null;
  forcePasswordChange?: boolean;
};

export type DashboardSummary = {
  metrics: {
    products: number;
    lowStock: number;
    todayOutputs: number;
    inventoryValue: number;
    inventoryValueLabel: string;
  };
  recentProducts: Array<{
    id: string;
    name: string;
    category: string;
    supplier: string;
    stock: number;
    minStock: number;
    status: "ok" | "baixo" | "zerado";
  }>;
  activeAlerts: Array<{
    id: string;
    title: string;
    message: string;
    severity: string;
    productName: string | null;
    createdAt: string;
  }>;
  categoryCoverage: Array<{
    name: string;
    stock: number;
    pct: number;
  }>;
  movementFeed: Array<{
    id: string;
    type: string;
    reason: string;
    quantity: number;
    createdAt: string;
    productName: string;
  }>;
  conversationFeed: Array<{
    id: string;
    phone: string;
    contactName?: string;
    lastMessage: string;
    updatedAt: string;
  }>;
};

export type Product = {
  id: string;
  name: string;
  sku: string;
  unit: string;
  stock: number;
  minStock: number;
  cost: number;
  price: number | null;
  notes?: string | null;
  categoryId: string;
  category: string;
  supplierId?: string | null;
  supplier: string;
  status: "ok" | "baixo" | "zerado";
  recentMovements?: Array<{
    id: string;
    type: string;
    reason: string;
    quantity: number;
    notes?: string | null;
    createdAt: string;
    userName: string;
  }>;
};

export type MetaPayload = {
  categories: Array<{ id: string; name: string }>;
  suppliers: Array<{ id: string; name: string }>;
};

export type Movement = {
  id: string;
  type: string;
  reason: string;
  quantity: number;
  notes?: string;
  channel: string;
  createdAt: string;
  productName: string;
  userName: string;
};

export type AlertItem = {
  id: string;
  title: string;
  message: string;
  severity: string;
  status: string;
  productName: string | null;
  createdAt: string;
  resolvedAt?: string | null;
};

export type Order = {
  id: string;
  code: string;
  orderType?: string;
  contactName?: string | null;
  contactEmail?: string | null;
  contactPhone?: string | null;
  sendWhatsapp?: boolean;
  whatsappStatus?: string | null;
  emailSentAt?: string | null;
  supplier: string;
  status: string;
  total: number;
  notes?: string | null;
  createdAt: string;
  items: Array<{
    id: string;
    productName: string;
    quantity: number;
    unitCost: number;
  }>;
};

export type ConversationListItem = {
  id: string;
  phone: string;
  contactName?: string;
  lastMessage: string;
  updatedAt: string;
};

export type ConversationDetails = {
  id: string;
  phone: string;
  contactName?: string;
  messages: Array<{
    id: string;
    author: "USER" | "BOT" | "SYSTEM";
    text: string;
    createdAt: string;
  }>;
};

export type StockRecurrence = {
  id: string;
  name: string;
  productId: string;
  productName: string;
  productUnit: string;
  productStock: number;
  quantity: number;
  unitCost: number | null;
  frequency: "MONTHLY";
  dayOfMonth: number;
  nextRunAt: string;
  status: "ACTIVE" | "PAUSED" | "CANCELLED";
  notes?: string | null;
  createdAt: string;
};
