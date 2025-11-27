export enum WarehouseId {
  ANA = 'Ana Depo (Mağaza)',
  ISTIM = 'İSTİM Depo',
  FERHATPASA = 'Ferhatpaşa Depo'
}

export enum Marketplace {
  WOOCOMMERCE = 'WooCommerce',
  TRENDYOL = 'Trendyol',
  HEPSIBURADA = 'Hepsiburada',
  PAZARAMA = 'Pazarama',
  N11 = 'N11',
  AMAZON = 'Amazon'
}

export enum OrderStatus {
  PENDING = 'Bekliyor', // Hazırlanıyor
  PREPARING = 'Hazırlanıyor', // Depocu is working on it
  PREPARED = 'Hazırlandı', // Validated
  SHIPPED = 'Kargolandı',
  CANCELLED = 'İptal Edildi',
  RETURNED = 'İade'
}

export enum TransferStatus {
  DRAFT = 'Taslak',
  WAITING_APPROVAL = 'Onay Bekliyor',
  IN_TRANSIT = 'Yolda',
  RECEIVED = 'Teslim Alındı'
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  ean: string;
  brand: string;
  category: string;
  costPrice: number;
  salesPrice: number;
  imageUrl: string;
  supplier: string;
  // Specific stock per warehouse
  stock: {
    [key in WarehouseId]: number;
  };
  minStock: {
    [key in WarehouseId]: number;
  };
  // Computed/Analytics
  turnover30Day?: number; // Stock turnover rate for last 30 days
  turnover6Month?: number; // Stock turnover rate for last 6 months
}

export interface OrderItem {
  sku: string;
  productName: string;
  quantity: number;
  scannedQuantity?: number; // For picking process
  imageUrl?: string;
}

export interface Order {
  id: string;
  marketplace: Marketplace;
  marketplaceOrderId: string;
  customerName: string;
  status: OrderStatus;
  items: OrderItem[];
  createdAt: string;
  warehouseId?: WarehouseId; // Assigned warehouse for fulfillment
}

export interface Transfer {
  id: string;
  fromWarehouse: WarehouseId;
  toWarehouse: WarehouseId;
  items: { sku: string; quantity: number }[];
  status: TransferStatus;
  createdAt: string;
  updatedAt?: string;
  createdBy: string;
}

export interface User {
  id: string;
  name: string;
  role: 'Süper Admin' | 'Yönetici' | 'Depo Sorumlusu' | 'Operasyon' | 'Finans';
  avatarUrl: string;
}

export interface MarketplaceSetting {
  platform: Marketplace;
  isEnabled: boolean;
  apiKey: string;
  apiSecret: string;
  sellerId?: string;
  storeUrl?: string; // For WooCommerce
  region?: string; // For Amazon
}