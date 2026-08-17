import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Layout/Sidebar'
import Header from './components/Layout/Header'
import Toast from './components/Toast/Toast'
import Dashboard from './pages/Dashboard/Dashboard'
import Products from './pages/Inventory/Products'
import Warehouses from './pages/Inventory/Warehouses'
import SalesInvoices from './pages/Sales/SalesInvoices'
import Customers from './pages/Customers/Customers'
import PurchaseInvoices from './pages/Purchases/PurchaseInvoices'
import Suppliers from './pages/Suppliers/Suppliers'
import Reports from './pages/Reports/Reports'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="app">
      <Toast />
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="main-content" style={{ marginRight: sidebarOpen ? 260 : 0 }}>
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/inventory/products" element={<Products />} />
            <Route path="/inventory/warehouses" element={<Warehouses />} />
            <Route path="/sales/invoices" element={<SalesInvoices />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/purchases/invoices" element={<PurchaseInvoices />} />
            <Route path="/suppliers" element={<Suppliers />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}
