import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { useData } from '../../context/DataStore'
import { Icon } from '../../components/Icons'

function AnimatedNumber({ target, duration = 1000 }) {
  const [val, setVal] = useState(0)
  const raf = useRef()

  useEffect(() => {
    const start = performance.now()
    function tick(now) {
      const p = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      setVal(Math.floor(ease * target))
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [target, duration])

  return val.toLocaleString()
}

const monthlyData = [
  { month: 'يناير', sales: 45000, purchases: 35000 },
  { month: 'فبراير', sales: 52000, purchases: 28000 },
  { month: 'مارس', sales: 48000, purchases: 32000 },
  { month: 'أبريل', sales: 61000, purchases: 40000 },
  { month: 'مايو', sales: 55000, purchases: 38000 },
  { month: 'يونيو', sales: 67000, purchases: 42000 },
]

const weeklyData = [
  { day: 'سب', orders: 12 }, { day: 'أح', orders: 8 },
  { day: 'ثل', orders: 15 }, { day: 'أر', orders: 10 },
  { day: 'خم', orders: 18 }, { day: 'جم', orders: 14 },
  { day: 'سب', orders: 6 },
]

const TooltipBox = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="chart-tooltip-row">
          <span className="chart-tooltip-dot" style={{ background: p.color }} />
          <span>{p.name}: {p.value.toLocaleString()} ر.س</span>
        </div>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const { products, customers, salesInvoices } = useData()
  const navigate = useNavigate()

  const totalSales = 338000
  const lowStock = products.filter(p => p.qty <= p.minStock).length
  const pendingInvoices = salesInvoices.filter(i => i.status === 'draft').length

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>لوحة التحكم</h1>
          <p className="page-subtitle">مرحباً بك، إليك ملخص اليوم</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-primary" onClick={() => navigate('/sales/invoices')}>
            <Icon name="plus" size={15} /> فاتورة بيع
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon-box stat-blue">
            <Icon name="money" size={20} color="#1a237e" />
          </div>
          <div className="stat-body">
            <span className="stat-value"><AnimatedNumber target={totalSales} /> ر.س</span>
            <span className="stat-label">إجمالي المبيعات</span>
          </div>
          <span className="stat-badge up">+12.5%</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon-box stat-teal">
            <Icon name="products" size={20} color="#00897b" />
          </div>
          <div className="stat-body">
            <span className="stat-value"><AnimatedNumber target={products.length} /></span>
            <span className="stat-label">الأصناف</span>
          </div>
          <span className="stat-badge up">+3</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon-box stat-purple">
            <Icon name="users" size={20} color="#7b1fa2" />
          </div>
          <div className="stat-body">
            <span className="stat-value"><AnimatedNumber target={customers.length} /></span>
            <span className="stat-label">العملاء</span>
          </div>
          <span className="stat-badge up">+2</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon-box stat-orange">
            <Icon name="sale" size={20} color="#e65100" />
          </div>
          <div className="stat-body">
            <span className="stat-value">{pendingInvoices}</span>
            <span className="stat-label">فواتير قيد الانتظار</span>
          </div>
          <span className="stat-badge down">-1</span>
        </div>
      </div>

      {lowStock > 0 && (
        <div className="alert-bar">
          <Icon name="warning" size={18} color="#e65100" />
          <span><strong>تنبيه:</strong> هناك {lowStock} أصناف وصلت للحد الأدنى من المخزون</span>
          <button className="btn btn-sm" onClick={() => navigate('/inventory/products')}>عرض الأصناف</button>
        </div>
      )}

      {/* Charts */}
      <div className="charts-row">
        <div className="card chart-card chart-wide">
          <div className="card-head">
            <h3>المبيعات والمشتريات</h3>
            <span className="card-head-sub">آخر 6 أشهر</span>
          </div>
          <div className="card-body chart-body">
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="gSale" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1a237e" stopOpacity={0.15}/>
                    <stop offset="100%" stopColor="#1a237e" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="gPur" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00bcd4" stopOpacity={0.15}/>
                    <stop offset="100%" stopColor="#00bcd4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#999' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#999' }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}ك`} />
                <Tooltip content={<TooltipBox />} />
                <Area type="monotone" dataKey="sales" name="المبيعات" stroke="#1a237e" fill="url(#gSale)" strokeWidth={2.5} dot={{ r: 3, fill: '#1a237e' }} />
                <Area type="monotone" dataKey="purchases" name="المشتريات" stroke="#00bcd4" fill="url(#gPur)" strokeWidth={2.5} dot={{ r: 3, fill: '#00bcd4' }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card chart-card">
          <div className="card-head">
            <h3>الطلبات الأسبوعية</h3>
          </div>
          <div className="card-body chart-body">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#999' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#999' }} axisLine={false} tickLine={false} />
                <Tooltip content={<TooltipBox />} />
                <Bar dataKey="orders" name="الطلبات" fill="#1a237e" radius={[4, 4, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Actions + Activity */}
      <div className="charts-row">
        <div className="card">
          <div className="card-head"><h3>إجراءات سريعة</h3></div>
          <div className="card-body">
            <div className="quick-grid">
              <button className="quick-btn" onClick={() => navigate('/sales/invoices')}>
                <Icon name="sale" size={20} />
                <span>فاتورة بيع</span>
              </button>
              <button className="quick-btn" onClick={() => navigate('/purchases/invoices')}>
                <Icon name="purchase" size={20} />
                <span>فاتورة شراء</span>
              </button>
              <button className="quick-btn" onClick={() => navigate('/inventory/products')}>
                <Icon name="products" size={20} />
                <span>صنف جديد</span>
              </button>
              <button className="quick-btn" onClick={() => navigate('/customers')}>
                <Icon name="users" size={20} />
                <span>عميل جديد</span>
              </button>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-head"><h3>آخر النشاطات</h3></div>
          <div className="card-body" style={{ padding: 0 }}>
            <table>
              <thead>
                <tr>
                  <th>النشاط</th>
                  <th>المرجع</th>
                  <th>المستخدم</th>
                  <th>المبلغ</th>
                  <th>الوقت</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span className="tag tag-blue">فاتورة بيع</span></td>
                  <td style={{ fontWeight: 600 }}>INV-2024-005</td>
                  <td>Ahmed Ali</td>
                  <td style={{ fontWeight: 600 }}>3,200 ر.س</td>
                  <td className="text-muted">منذ 15 دقيقة</td>
                </tr>
                <tr>
                  <td><span className="tag tag-green">إضافة صنف</span></td>
                  <td style={{ fontWeight: 600 }}>فلتر هواء</td>
                  <td>Ahmed Ali</td>
                  <td className="text-muted">—</td>
                  <td className="text-muted">منذ 1 ساعة</td>
                </tr>
                <tr>
                  <td><span className="tag tag-orange">تسديد دفعة</span></td>
                  <td style={{ fontWeight: 600 }}>مؤسسة الفهد</td>
                  <td>Khaled Omar</td>
                  <td style={{ fontWeight: 600 }}>3,500 ر.س</td>
                  <td className="text-muted">منذ 2 ساعات</td>
                </tr>
                <tr>
                  <td><span className="tag tag-purple">فاتورة شراء</span></td>
                  <td style={{ fontWeight: 600 }}>PUR-2024-003</td>
                  <td>Mohamed Hassan</td>
                  <td style={{ fontWeight: 600 }}>14,500 ر.س</td>
                  <td className="text-muted">منذ 3 ساعات</td>
                </tr>
                <tr>
                  <td><span className="tag tag-teal">جرد مخزون</span></td>
                  <td style={{ fontWeight: 600 }}>المخزن الرئيسي</td>
                  <td>Ahmed Ali</td>
                  <td className="text-muted">—</td>
                  <td className="text-muted">منذ 5 ساعات</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
