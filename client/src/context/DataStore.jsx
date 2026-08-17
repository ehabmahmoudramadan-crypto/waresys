import { createContext, useContext, useState, useCallback } from 'react'
import {
  products as initProducts,
  warehouses as initWarehouses,
  customers as initCustomers,
  suppliers as initSuppliers,
  salesInvoices as initSales,
  purchaseInvoices as initPurchases,
} from '../services/mockData'

const DataStore = createContext()

export function useData() {
  return useContext(DataStore)
}

let nextId = 100

function genId() {
  return ++nextId
}

export function DataStoreProvider({ children }) {
  const [products, setProducts] = useState(initProducts)
  const [warehouses, setWarehouses] = useState(initWarehouses)
  const [customers, setCustomers] = useState(initCustomers)
  const [suppliers, setSuppliers] = useState(initSuppliers)
  const [salesInvoices, setSalesInvoices] = useState(initSales)
  const [purchaseInvoices, setPurchaseInvoices] = useState(initPurchases)
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'success') => {
    const id = genId()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3000)
  }, [])

  // Products
  const addProduct = useCallback((product) => {
    setProducts(prev => [...prev, { ...product, id: genId() }])
    addToast('تم إضافة الصنف بنجاح')
  }, [addToast])

  const updateProduct = useCallback((id, updates) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p))
    addToast('تم تعديل الصنف بنجاح')
  }, [addToast])

  const deleteProduct = useCallback((id) => {
    setProducts(prev => prev.filter(p => p.id !== id))
    addToast('تم حذف الصنف', 'warning')
  }, [addToast])

  // Warehouses
  const addWarehouse = useCallback((warehouse) => {
    setWarehouses(prev => [...prev, { ...warehouse, id: genId() }])
    addToast('تم إضافة المخزن بنجاح')
  }, [addToast])

  const updateWarehouse = useCallback((id, updates) => {
    setWarehouses(prev => prev.map(w => w.id === id ? { ...w, ...updates } : w))
    addToast('تم تعديل المخزن بنجاح')
  }, [addToast])

  const deleteWarehouse = useCallback((id) => {
    setWarehouses(prev => prev.filter(w => w.id !== id))
    addToast('تم حذف المخزن', 'warning')
  }, [addToast])

  // Customers
  const addCustomer = useCallback((customer) => {
    setCustomers(prev => [...prev, { ...customer, id: genId() }])
    addToast('تم إضافة العميل بنجاح')
  }, [addToast])

  const updateCustomer = useCallback((id, updates) => {
    setCustomers(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c))
    addToast('تم تعديل العميل بنجاح')
  }, [addToast])

  const deleteCustomer = useCallback((id) => {
    setCustomers(prev => prev.filter(c => c.id !== id))
    addToast('تم حذف العميل', 'warning')
  }, [addToast])

  // Suppliers
  const addSupplier = useCallback((supplier) => {
    setSuppliers(prev => [...prev, { ...supplier, id: genId() }])
    addToast('تم إضافة المورد بنجاح')
  }, [addToast])

  const updateSupplier = useCallback((id, updates) => {
    setSuppliers(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s))
    addToast('تم تعديل المورد بنجاح')
  }, [addToast])

  const deleteSupplier = useCallback((id) => {
    setSuppliers(prev => prev.filter(s => s.id !== id))
    addToast('تم حذف المورد', 'warning')
  }, [addToast])

  // Sales Invoices
  const addSalesInvoice = useCallback((invoice) => {
    const no = `INV-2024-${String(salesInvoices.length + 1).padStart(3, '0')}`
    setSalesInvoices(prev => [...prev, { ...invoice, id: genId(), no }])
    addToast('تم إنشاء فاتورة البيع بنجاح')
  }, [salesInvoices.length, addToast])

  // Purchase Invoices
  const addPurchaseInvoice = useCallback((invoice) => {
    const no = `PUR-2024-${String(purchaseInvoices.length + 1).padStart(3, '0')}`
    setPurchaseInvoices(prev => [...prev, { ...invoice, id: genId(), no }])
    addToast('تم إنشاء فاتورة الشراء بنجاح')
  }, [purchaseInvoices.length, addToast])

  const value = {
    products, warehouses, customers, suppliers,
    salesInvoices, purchaseInvoices, toasts,
    addProduct, updateProduct, deleteProduct,
    addWarehouse, updateWarehouse, deleteWarehouse,
    addCustomer, updateCustomer, deleteCustomer,
    addSupplier, updateSupplier, deleteSupplier,
    addSalesInvoice, addPurchaseInvoice,
    addToast,
  }

  return <DataStore.Provider value={value}>{children}</DataStore.Provider>
}
