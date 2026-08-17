import { useState } from 'react'
import { useData } from '../../context/DataStore'
import { Icon } from '../../components/Icons'

const emptyCustomer = { code: '', name: '', phone: '', email: '', balance: 0, creditLimit: 0, totalSales: 0 }

export default function Customers() {
  const { customers, addCustomer, updateCustomer, deleteCustomer } = useData()
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [form, setForm] = useState(emptyCustomer)
  const [confirmDelete, setConfirmDelete] = useState(null)

  const filtered = customers.filter(c =>
    c.name.includes(search) || c.code.includes(search) || c.phone.includes(search)
  )

  function openAdd() { setEditItem(null); setForm(emptyCustomer); setShowModal(true) }
  function openEdit(c) { setEditItem(c); setForm({ ...c }); setShowModal(true) }
  function handleSave() {
    if (!form.code.trim() || !form.name.trim()) return
    editItem ? updateCustomer(editItem.id, form) : addCustomer(form)
    setShowModal(false)
  }
  function setField(k, v) { setForm(prev => ({ ...prev, [k]: v })) }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>العملاء</h1>
          <p className="page-subtitle">إدارة بيانات العملاء وأرصدتهم</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-outline"><Icon name="download" size={15} /> تصدير</button>
          <button className="btn btn-primary" onClick={openAdd}><Icon name="plus" size={15} /> عميل جديد</button>
        </div>
      </div>

      <div className="table-container">
        <div className="table-toolbar">
          <div className="table-count">إجمالي العملاء: <strong>{filtered.length}</strong></div>
          <div className="table-toolbar-left">
            <div className="search-box">
              <Icon name="search" size={16} color="#999" />
              <input className="search-input" placeholder="بحث بالاسم أو الكود..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
        </div>
        <table>
          <thead>
            <tr><th>الكود</th><th>الاسم</th><th>الجوال</th><th>البريد</th><th>الرصيد</th><th>الحد الائتماني</th><th>إجمالي المبيعات</th><th></th></tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id}>
                <td className="mono">{c.code}</td>
                <td style={{ fontWeight: 600 }}>{c.name}</td>
                <td dir="ltr" className="text-muted">{c.phone}</td>
                <td className="text-muted">{c.email}</td>
                <td className={c.balance > 0 ? 'text-danger' : 'text-success'} style={{ fontWeight: 600 }}>
                  {c.balance.toLocaleString()} ر.س
                </td>
                <td>{c.creditLimit.toLocaleString()} ر.س</td>
                <td>{c.totalSales.toLocaleString()} ر.س</td>
                <td>
                  <div className="row-actions">
                    <button className="icon-btn" onClick={() => openEdit(c)}><Icon name="edit" size={15} /></button>
                    <button className="icon-btn danger" onClick={() => setConfirmDelete(c)}><Icon name="trash" size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editItem ? 'تعديل العميل' : 'إضافة عميل جديد'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}><Icon name="close" size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label>كود العميل</label>
                  <input className="form-control" value={form.code} onChange={e => setField('code', e.target.value)} placeholder="C-001" />
                </div>
                <div className="form-group">
                  <label>اسم العميل</label>
                  <input className="form-control" value={form.name} onChange={e => setField('name', e.target.value)} placeholder="اسم العميل" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>رقم الجوال</label>
                  <input className="form-control" value={form.phone} onChange={e => setField('phone', e.target.value)} placeholder="05xxxxxxxx" />
                </div>
                <div className="form-group">
                  <label>البريد الإلكتروني</label>
                  <input className="form-control" value={form.email} onChange={e => setField('email', e.target.value)} placeholder="email@domain.com" />
                </div>
              </div>
              <div className="form-group">
                <label>الحد الائتماني</label>
                <input className="form-control" type="number" value={form.creditLimit} onChange={e => setField('creditLimit', Number(e.target.value))} />
              </div>
              <div className="form-actions">
                <button className="btn btn-outline" onClick={() => setShowModal(false)}>إلغاء</button>
                <button className="btn btn-primary" onClick={handleSave}>حفظ</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="modal modal-sm" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>تأكيد الحذف</h3>
              <button className="modal-close" onClick={() => setConfirmDelete(null)}><Icon name="close" size={18} /></button>
            </div>
            <div className="modal-body">
              <p>هل أنت متأكد من حذف "<strong>{confirmDelete.name}</strong>"؟</p>
              <div className="form-actions">
                <button className="btn btn-outline" onClick={() => setConfirmDelete(null)}>إلغاء</button>
                <button className="btn btn-danger" onClick={() => { deleteCustomer(confirmDelete.id); setConfirmDelete(null) }}>حذف</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
