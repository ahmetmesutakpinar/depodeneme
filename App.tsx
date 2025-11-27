
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Inventory } from './pages/Inventory';
import { ProductForm } from './pages/ProductForm';
import { Orders } from './pages/Orders';
import { Picking } from './pages/Picking';
import { Transfers } from './pages/Transfers';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';
import { StockLookup } from './pages/StockLookup';
import { Product, Order, Transfer, MarketplaceSetting } from './types';
import { api } from './services/api';

export const AppContext = React.createContext<{
  products: Product[];
  orders: Order[];
  transfers: Transfer[];
  settings: MarketplaceSetting[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  updateOrder: (order: Order) => void;
  addTransfer: (transfer: Transfer) => void;
  updateTransfer: (transfer: Transfer) => void;
  updateSettings: (settings: MarketplaceSetting[]) => void;
}>({
  products: [],
  orders: [],
  transfers: [],
  settings: [],
  addProduct: () => {},
  updateProduct: () => {},
  updateOrder: () => {},
  addTransfer: () => {},
  updateTransfer: () => {},
  updateSettings: () => {},
});

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [transfers, setTransfers] = useState<Transfer[]>([]);
  const [settings, setSettings] = useState<MarketplaceSetting[]>([]);
  const [loading, setLoading] = useState(true);

  // Initial Data Fetch
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [p, o, t, s] = await Promise.all([
          api.getProducts(),
          api.getOrders(),
          api.getTransfers(),
          api.getSettings()
        ]);
        setProducts(p);
        setOrders(o);
        setTransfers(t);
        setSettings(s);
      } catch (err) {
        console.error("Failed to connect to backend", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const addProduct = async (product: Product) => {
    // Optimistic update
    setProducts(prev => [product, ...prev]);
    // Backend call
    await api.createProduct(product);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const updateOrder = async (updatedOrder: Order) => {
    setOrders(prev => prev.map(o => o.id === updatedOrder.id ? updatedOrder : o));
    await api.updateOrder(updatedOrder);
  };

  const addTransfer = async (newTransfer: Transfer) => {
    setTransfers(prev => [newTransfer, ...prev]);
    await api.createTransfer(newTransfer);
  };

  const updateTransfer = async (updatedTransfer: Transfer) => {
    setTransfers(prev => prev.map(t => t.id === updatedTransfer.id ? updatedTransfer : t));
    await api.updateTransferStatus(updatedTransfer.id, updatedTransfer.status);
  }

  const updateSettings = async (newSettings: MarketplaceSetting[]) => {
    setSettings(newSettings);
    await api.saveSettings(newSettings);
  };

  if (loading) {
    return (
        <div className="h-screen w-full flex items-center justify-center bg-gray-100">
            <div className="flex flex-col items-center">
                <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin mb-4"></div>
                <h2 className="text-xl font-bold text-black">NexusWMS Başlatılıyor...</h2>
                <p className="text-gray-500">Backend bağlantısı kuruluyor</p>
            </div>
        </div>
    );
  }

  return (
    <AppContext.Provider value={{ 
      products, 
      orders, 
      transfers, 
      settings,
      addProduct,
      updateProduct,
      updateOrder, 
      addTransfer,
      updateTransfer,
      updateSettings
    }}>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="inventory/add" element={<ProductForm />} />
            <Route path="orders" element={<Orders />} />
            <Route path="picking" element={<Picking />} />
            <Route path="lookup" element={<StockLookup />} />
            <Route path="transfers" element={<Transfers />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Router>
    </AppContext.Provider>
  );
}

export default App;
