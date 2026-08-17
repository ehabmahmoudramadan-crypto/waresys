import { useState } from 'react'
import { useData } from '../../context/DataStore'
import { Icon } from '../../components/Icons'

const emptyItem = { productId: '', quantity: 1, unitPrice: 0, discountPercent: 0 }

export default function SalesInvoices() {
  const { salesInvoices, products, customers, addSalesInvoice } = useData()
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [showDetail, setShowDetail] = useState(null)
  const [invoice, setInvoice] = useState({
    customerId: '', invoiceDate: new Date().toISOString().split('T')[0],
    discountAmount: 0, notes: '', status: 'draft',
    items: [{ ...emptyItem }],
  })

  const filtered = salesInvoices.filter(inv =>
    inv.no.includes(search) || inv.customer.includes(search)
  )
  const selectedCustomer = customers.find(c => c.id === Number(invoice.customerId))

  function calcItemTotal(item) {
    const product = products.find(p => p.id === Number(item.productId))
    const price = product ? product.salePrice : item.unitPrice
    return price * item.quantity * (1 - item.discountPercent / 100)
  }
  function getInvoiceTotal() { return invoice.items.reduce((s, i) => s + calcItemTotal(i), 0) }

  function updateItem(idx, key, val) {
    setInvoice(prev => {
      const items = [...prev.items]
      items[idx] = { ...items[idx], [key]: val }
      if (key === 'productId') {
        const p = products.find(pp => pp.id === Number(val))
        if (p) items[idx].unitPrice = p.salePrice
      }
      return { ...prev, items }
    })
  }

  function handleSave() {
    if (!invoice.customerId || invoice.items.every(i => !i.productId)) return
    const c = customers.find(cc => cc.id === Number(invoice.customerId))
    const total = getInvoiceTotal()
    addSalesInvoice({
      customer: c?.name || '', date: invoice.invoiceDate,
      total: Math.round(total + Number(invoice.discountAmount)),
      discount: Number(invoice.discountAmount), net: Math.round(total),
      paid: 0, status: invoice.status,
    })
    setShowModal(false)
    setInvoice({ customerId: '', invoiceDate: new Date().toISOString().split('T')[0], discountAmount: 0, notes: '', status: 'draft', items: [{ ...emptyItem }] })
  }

  return (
    <div>
      <div className="page-header">
        <div><h1>فواتير البيع</h1><p className="page-subtitle">إدارة فواتير المبيعات</p></div>
        <div className="page-header-actions">
          <button className="btn btn-outline"><Icon name="download" size={15} /> تصدير</button>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}><Icon name="plus" size={15} /> فاتورة جديدة</button>
        </div>
      </div>

      <div className="table-container">
        <div className="table-toolbar">
          <div className="table-count">إجمالي الفواتير: <strong>{filtered.length}</strong></div>
          <div className="table-toolbar-left">
            <div className="search-box">
              <Icon name="search" size={16} color="#999" />
              <input className="search-input" placeholder="بحث..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
        </div>
        <table>
          <thead>
            <tr><th>رقم الفاتورة</th><th>العميل</th><th>التاريخ</th><th>الإجمالي</th><th>الخصم</th><th>الصافي</th><th>المدفوع</th><th>الحالة</th><th></th></tr>
          </thead>
          <tbody>
            {filtered.map(inv => (
              <tr key={inv.id}>
                <td className="mono">{inv.no}</td>
                <td style={{ fontWeight: 600 }}>{inv.customer}</td>
                <td className="text-muted">{inv.date}</td>
                <td>{inv.total.toLocaleString()} ر.س</td>
                <td className="text-muted">{inv.discount.toLocaleString()} ر.س</td>
                <td style={{ fontWeight: 600 }}>{inv.net.toLocaleString()} ر.س</td>
                <td>{inv.paid.toLocaleString()} ر.س</td>
                <td><span className={`status-badge ${inv.status}`}>{inv.status === 'confirmed' ? 'مؤكدة' : inv.status === 'draft' ? 'مسودة' : 'ملغية'}</span></td>
                <td><button className="icon-btn" onClick={() => setShowDetail(inv)}><Icon name="eye" size={15} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>فاتورة بيع جديدة</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}><Icon name="close" size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label>العميل</label>
                  <select className="form-control" value={invoice.customerId} onChange={e => setInvoice(prev => ({ ...prev, customerId: e.target.value }))}>
                    <option value="">اختر العميل...</option>
                    {customers.map(c => <option key={c.id} value={c.id}>{c.name} ({c.code})</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>التاريخ</label>
                  <input className="form-control" type="date" value={invoice.invoiceDate} onChange={e => setInvoice(prev => ({ ...prev, invoiceDate: e.target.value }))} />
                </div>
              </div>

              {selectedCustomer && (
                <div className="info-bar">
                  <span>الرصيد: <strong>{selectedCustomer.balance.toLocaleString()} ر.س</strong></span>
                  <span>الحد الائتماني: <strong>{selectedCustomer.creditLimit.toLocaleString()} ر.س</strong></span>
                </div>
              )}

              <div className="items-section">
                <div className="items-head">
                  <h4>الأصناف</h4>
                  <button className="btn btn-sm btn-accent" onClick={() => setInvoice(prev => ({ ...prev, items: [...prev.items, { ...emptyItem }] }))}>
                    <Icon name="plus" size={14} /> إضافة صنف
                  </button>
                </div>
                <div className="items-list">
                  {invoice.items.map((item, i) => (
                    <div className="invoice-row" key={i}>
                      <span className="invoice-row-num">{i + 1}</span>
                      <select className="form-control form-sm" value={item.productId} onChange={e => updateItem(i, 'productId', e.target.value)}>
                        <option value="">اختر الصنف...</option>
                        {products.map(p => <option key={p.id} value={p.id}>{p.name} - {p.salePrice} ر.س</option>)}
                      </select>
                      <input className="form-control form-sm" type="number" min="1" value={item.quantity} onChange={e => updateItem(i, 'quantity', Number(e.target.value))} style={{ width: 70 }} />
                      <input className="form-control form-sm" type="number" min="0" value={item.unitPrice} onChange={e => updateItem(i, 'unitPrice', Number(e.target.value))} style={{ width: 90 }} />
                      <input className="form-control form-sm" type="number" min="0" max="100" value={item.discountPercent} onChange={e => updateItem(i, 'discountPercent', Number(e.target.value))} style={{ width: 60 }} />
                      <span className="invoice-row-total">{calcItemTotal(item).toLocaleString()} ر.س</span>
                      <button className="icon-btn danger" onClick={() => invoice.items.length > 1 && setInvoice(prev => ({ ...prev, items: prev.items.filter((_, j) => j !== i) }))} disabled={invoice.items.length <= 1}>
                        <Icon name="close" size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="invoice-total-box">
                <div className="total-row"><span>الإجمالي</span><strong>{getInvoiceTotal().toLocaleString()} ر.س</strong></div>
                <div className="total-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span>خصم إضافي</span>
                    <input className="form-control form-sm" type="number" min="0" value={invoice.discountAmount} onChange={e => setInvoice(prev => ({ ...prev, discountAmount: e.target.value }))} style={{ width: 90 }} />
                  </div>
                  <span className="text-danger">-{Number(invoice.discountAmount).toLocaleString()} ر.س</span>
                </div>
                <div className="total-row total-final"><span>الصافي</span><strong>{(getInvoiceTotal() - Number(invoice.discountAmount)).toLocaleString()} ر.س</strong></div>
              </div>

              <div className="form-group" style={{ marginTop: 12 }}>
                <label>ملاحظات</label>
                <textarea className="form-control" rows="2" value={invoice.notes} onChange={e => setInvoice(prev => ({ ...prev, notes: e.target.value }))} placeholder="اختياري..." />
              </div>

              <div className="form-actions">
                <button className="btn btn-outline" onClick={() => setShowModal(false)}>إلغاء</button>
                <button className="btn btn-primary" onClick={handleSave}>حفظ الفاتورة</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showDetail && (
        <div className="modal-overlay" onClick={() => setShowDetail(null)}>
          <div className="modal modal-sm" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{showDetail.no}</h3>
              <button className="modal-close" onClick={() => setShowDetail(null)}><Icon name="close" size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="detail-list">
                <div className="detail-row"><span>العميل</span><strong>{showDetail.customer}</strong></div>
                <div className="detail-row"><span>التاريخ</span><strong>{showDetail.date}</strong></div>
                <div className="detail-row"><span>الإجمالي</span><strong>{showDetail.total.toLocaleString()} ر.س</strong></div>
                <div className="detail-row"><span>الخصم</span><strong>{showDetail.discount.toLocaleString()} ر.س</strong></div>
                <div className="detail-row"><span>الصافي</span><strong style={{ color: 'var(--primary)' }}>{showDetail.net.toLocaleString()} ر.س</strong></div>
                <div className="detail-row"><span>المدفوع</span><strong>{showDetail.paid.toLocaleString()} ر.س</strong></div>
                <div className="detail-row"><span>الحالة</span><span className={`status-badge ${showDetail.status}`}>{showDetail.status === 'confirmed' ? 'مؤكدة' : showDetail.status === 'draft' ? 'مسودة' : 'ملغية'}</span></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
