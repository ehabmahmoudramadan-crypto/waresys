import { useState } from 'react'
import { useData } from '../../context/DataStore'
import { Icon } from '../../components/Icons'

const emptyProduct = {
  code: '', name: '', category: 'زيوت', unit: 'قطعة',
  costPrice: 0, salePrice: 0, qty: 0, minStock: 0, warehouse: 'المخزن الرئيسي',
}

const categories = ['زيوت', 'فلاتر', 'بطاريات', 'إطارات', 'فرامل', 'كهرباء']
const units = ['قطعة', 'لتر', 'طقم', 'كيلو']

export default function Products() {
  const { products, addProduct, updateProduct, deleteProduct } = useData()
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [form, setForm] = useState(emptyProduct)
  const [confirmDelete, setConfirmDelete] = useState(null)

  const filtered = products.filter(p =>
    p.name.includes(search) || p.code.includes(search) || p.category.includes(search)
  )

  function openAdd() { setEditItem(null); setForm(emptyProduct); setShowModal(true) }
  function openEdit(p) { setEditItem(p); setForm({ ...p }); setShowModal(true) }
  function handleSave() {
    if (!form.code.trim() || !form.name.trim()) return
    editItem ? updateProduct(editItem.id, form) : addProduct(form)
    setShowModal(false)
  }
  function setField(k, v) { setForm(prev => ({ ...prev, [k]: v })) }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>الأصناف</h1>
          <p className="page-subtitle">إدارة أصناف المخزون والمنتجات</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-outline"><Icon name="download" size={15} /> تصدير</button>
          <button className="btn btn-primary" onClick={openAdd}><Icon name="plus" size={15} /> صنف جديد</button>
        </div>
      </div>

      <div className="table-container">
        <div className="table-toolbar">
          <div className="table-count">إجمالي الأصناف: <strong>{filtered.length}</strong></div>
          <div className="table-toolbar-left">
            <div className="search-box">
              <Icon name="search" size={16} color="#999" />
              <input className="search-input" placeholder="بحث بالاسم أو الكود..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>الكود</th><th>الاسم</th><th>التصنيف</th><th>الوحدة</th>
              <th>سعر التكلفة</th><th>سعر البيع</th><th>الكمية</th><th>المخزن</th><th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td className="mono">{p.code}</td>
                <td style={{ fontWeight: 600 }}>{p.name}</td>
                <td><span className="tag tag-default">{p.category}</span></td>
                <td>{p.unit}</td>
                <td>{p.costPrice.toLocaleString()} ر.س</td>
                <td>{p.salePrice.toLocaleString()} ر.س</td>
                <td>
                  <span className={p.qty <= p.minStock ? 'text-danger' : ''} style={{ fontWeight: 600 }}>
                    {p.qty}
                  </span>
                  {p.qty <= p.minStock && <span className="inline-warn" title="تحت الحد الأدنى">!</span>}
                </td>
                <td className="text-muted">{p.warehouse}</td>
                <td>
                  <div className="row-actions">
                    <button className="icon-btn" onClick={() => openEdit(p)} title="تعديل"><Icon name="edit" size={15} /></button>
                    <button className="icon-btn danger" onClick={() => setConfirmDelete(p)} title="حذف"><Icon name="trash" size={15} /></button>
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
              <h3>{editItem ? 'تعديل الصنف' : 'إضافة صنف جديد'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}><Icon name="close" size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label>كود الصنف</label>
                  <input className="form-control" value={form.code} onChange={e => setField('code', e.target.value)} placeholder="P-001" />
                </div>
                <div className="form-group">
                  <label>اسم الصنف</label>
                  <input className="form-control" value={form.name} onChange={e => setField('name', e.target.value)} placeholder="اسم الصنف" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>التصنيف</label>
                  <select className="form-control" value={form.category} onChange={e => setField('category', e.target.value)}>
                    {categories.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>الوحدة</label>
                  <select className="form-control" value={form.unit} onChange={e => setField('unit', e.target.value)}>
                    {units.map(u => <option key={u}>{u}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>سعر التكلفة</label>
                  <input className="form-control" type="number" value={form.costPrice} onChange={e => setField('costPrice', Number(e.target.value))} />
                </div>
                <div className="form-group">
                  <label>سعر البيع</label>
                  <input className="form-control" type="number" value={form.salePrice} onChange={e => setField('salePrice', Number(e.target.value))} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>الكمية</label>
                  <input className="form-control" type="number" value={form.qty} onChange={e => setField('qty', Number(e.target.value))} />
                </div>
                <div className="form-group">
                  <label>حد الطلب الأدنى</label>
                  <input className="form-control" type="number" value={form.minStock} onChange={e => setField('minStock', Number(e.target.value))} />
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
                <button className="btn btn-danger" onClick={() => { deleteProduct(confirmDelete.id); setConfirmDelete(null) }}>حذف</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
