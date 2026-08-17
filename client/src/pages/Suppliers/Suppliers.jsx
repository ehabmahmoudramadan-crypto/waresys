import { useState } from 'react'
import { useData } from '../../context/DataStore'
import { Icon } from '../../components/Icons'

const emptySupplier = { code: '', name: '', phone: '', email: '', balance: 0, totalPurchases: 0 }

export default function Suppliers() {
  const { suppliers, addSupplier, updateSupplier, deleteSupplier } = useData()
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [form, setForm] = useState(emptySupplier)
  const [confirmDelete, setConfirmDelete] = useState(null)

  const filtered = suppliers.filter(s =>
    s.name.includes(search) || s.code.includes(search)
  )

  function openAdd() { setEditItem(null); setForm(emptySupplier); setShowModal(true) }
  function openEdit(s) { setEditItem(s); setForm({ ...s }); setShowModal(true) }
  function handleSave() {
    if (!form.code.trim() || !form.name.trim()) return
    editItem ? updateSupplier(editItem.id, form) : addSupplier(form)
    setShowModal(false)
  }
  function setField(k, v) { setForm(prev => ({ ...prev, [k]: v })) }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>الموردين</h1>
          <p className="page-subtitle">إدارة بيانات الموردين والعلاقات</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-outline"><Icon name="download" size={15} /> تصدير</button>
          <button className="btn btn-primary" onClick={openAdd}><Icon name="plus" size={15} /> مورد جديد</button>
        </div>
      </div>

      <div className="table-container">
        <div className="table-toolbar">
          <div className="table-count">إجمالي الموردين: <strong>{filtered.length}</strong></div>
          <div className="table-toolbar-left">
            <div className="search-box">
              <Icon name="search" size={16} color="#999" />
              <input className="search-input" placeholder="بحث..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
        </div>
        <table>
          <thead>
            <tr><th>الكود</th><th>الاسم</th><th>الجوال</th><th>البريد</th><th>رصيد مستحق</th><th>إجمالي المشتريات</th><th></th></tr>
          </thead>
          <tbody>
            {filtered.map(s => (
              <tr key={s.id}>
                <td className="mono">{s.code}</td>
                <td style={{ fontWeight: 600 }}>{s.name}</td>
                <td dir="ltr" className="text-muted">{s.phone}</td>
                <td className="text-muted">{s.email}</td>
                <td className={s.balance > 0 ? 'text-danger' : 'text-success'} style={{ fontWeight: 600 }}>
                  {s.balance.toLocaleString()} ر.س
                </td>
                <td>{s.totalPurchases.toLocaleString()} ر.س</td>
                <td>
                  <div className="row-actions">
                    <button className="icon-btn" onClick={() => openEdit(s)}><Icon name="edit" size={15} /></button>
                    <button className="icon-btn danger" onClick={() => setConfirmDelete(s)}><Icon name="trash" size={15} /></button>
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
              <h3>{editItem ? 'تعديل المورد' : 'إضافة مورد جديد'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}><Icon name="close" size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label>كود المورد</label>
                  <input className="form-control" value={form.code} onChange={e => setField('code', e.target.value)} placeholder="S-001" />
                </div>
                <div className="form-group">
                  <label>اسم المورد</label>
                  <input className="form-control" value={form.name} onChange={e => setField('name', e.target.value)} placeholder="اسم المورد" />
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
                <button className="btn btn-danger" onClick={() => { deleteSupplier(confirmDelete.id); setConfirmDelete(null) }}>حذف</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
