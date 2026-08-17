import { useState } from 'react'
import { useData } from '../../context/DataStore'
import { Icon } from '../../components/Icons'

const emptyWarehouse = { name: '', location: '', manager: '', capacity: '50%', items: 0 }

export default function Warehouses() {
  const { warehouses, addWarehouse, updateWarehouse, deleteWarehouse } = useData()
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [form, setForm] = useState(emptyWarehouse)
  const [confirmDelete, setConfirmDelete] = useState(null)

  const filtered = warehouses.filter(w =>
    w.name.includes(search) || w.location.includes(search)
  )

  function openAdd() { setEditItem(null); setForm(emptyWarehouse); setShowModal(true) }
  function openEdit(w) { setEditItem(w); setForm({ ...w }); setShowModal(true) }
  function handleSave() {
    if (!form.name.trim()) return
    editItem ? updateWarehouse(editItem.id, form) : addWarehouse(form)
    setShowModal(false)
  }
  function setField(k, v) { setForm(prev => ({ ...prev, [k]: v })) }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>المخازن</h1>
          <p className="page-subtitle">إدارة المخازن ومواقع التخزين</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-primary" onClick={openAdd}><Icon name="plus" size={15} /> مخزن جديد</button>
        </div>
      </div>

      <div className="table-container">
        <div className="table-toolbar">
          <div className="table-count">إجمالي المخازن: <strong>{filtered.length}</strong></div>
          <div className="table-toolbar-left">
            <div className="search-box">
              <Icon name="search" size={16} color="#999" />
              <input className="search-input" placeholder="بحث..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
        </div>
        <table>
          <thead>
            <tr><th>الاسم</th><th>الموقع</th><th>المسؤول</th><th>عدد الأصناف</th><th>السعة</th><th></th></tr>
          </thead>
          <tbody>
            {filtered.map(w => (
              <tr key={w.id}>
                <td style={{ fontWeight: 600 }}>{w.name}</td>
                <td className="text-muted">{w.location}</td>
                <td>{w.manager}</td>
                <td>{w.items}</td>
                <td>
                  <div className="capacity-bar">
                    <div className="capacity-track">
                      <div className="capacity-fill" style={{
                        width: w.capacity,
                        background: parseInt(w.capacity) > 70 ? 'var(--warning)' : parseInt(w.capacity) > 40 ? 'var(--success)' : 'var(--info)',
                      }} />
                    </div>
                    <span className="capacity-text">{w.capacity}</span>
                  </div>
                </td>
                <td>
                  <div className="row-actions">
                    <button className="icon-btn" onClick={() => openEdit(w)}><Icon name="edit" size={15} /></button>
                    <button className="icon-btn danger" onClick={() => setConfirmDelete(w)}><Icon name="trash" size={15} /></button>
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
              <h3>{editItem ? 'تعديل المخزن' : 'إضافة مخزن جديد'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}><Icon name="close" size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label>اسم المخزن</label>
                  <input className="form-control" value={form.name} onChange={e => setField('name', e.target.value)} placeholder="المخزن الرئيسي" />
                </div>
                <div className="form-group">
                  <label>الموقع</label>
                  <input className="form-control" value={form.location} onChange={e => setField('location', e.target.value)} placeholder="المدينة" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>المسؤول</label>
                  <input className="form-control" value={form.manager} onChange={e => setField('manager', e.target.value)} placeholder="اسم المسؤول" />
                </div>
                <div className="form-group">
                  <label>السعة (%)</label>
                  <input className="form-control" value={form.capacity} onChange={e => setField('capacity', e.target.value)} placeholder="50%" />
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
                <button className="btn btn-danger" onClick={() => { deleteWarehouse(confirmDelete.id); setConfirmDelete(null) }}>حذف</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
