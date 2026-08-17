import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { useData } from '../../context/DataStore'
import { Icon } from '../../components/Icons'

const COLORS = ['#1a237e', '#00bcd4', '#4caf50', '#ff9800', '#f44336', '#9c27b0']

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

const salesByCustomer = [
  { name: 'شركة الأمل', value: 200000 },
  { name: 'شركة النصر', value: 120000 },
  { name: 'مؤسسة الفهد', value: 85000 },
  { name: 'معرض السيارات', value: 45000 },
  { name: 'محمد عبدالله', value: 15000 },
]

const purchasesBySupplier = [
  { name: 'المصادر المتحدة', value: 350000 },
  { name: 'بترول خليجي', value: 280000 },
  { name: 'الإطارات الممتازة', value: 190000 },
  { name: 'مستودع قطع الغيار', value: 95000 },
]

const profitData = [
  { month: 'يناير', revenue: 45000, cost: 35000, profit: 10000 },
  { month: 'فبراير', revenue: 52000, cost: 28000, profit: 24000 },
  { month: 'مارس', revenue: 48000, cost: 32000, profit: 16000 },
  { month: 'أبريل', revenue: 61000, cost: 40000, profit: 21000 },
  { month: 'مايو', revenue: 55000, cost: 38000, profit: 17000 },
  { month: 'يونيو', revenue: 67000, cost: 42000, profit: 25000 },
]

const reports = [
  { icon: 'sale', title: 'تقرير المبيعات', desc: 'إجمالي المبيعات حسب الفترات والعملاء' },
  { icon: 'stock', title: 'تقرير المخزون', desc: 'أرصدة المخزون والمنتجات تحت حد الطلب' },
  { icon: 'purchase', title: 'تقرير المشتريات', desc: 'إجمالي المشتريات حسب الفترات والموردين' },
  { icon: 'money', title: 'كشف حساب عميل', desc: 'حركة حساب عميل خلال فترة محددة' },
  { icon: 'supplier', title: 'كشف حساب مورد', desc: 'حركة حساب مورد خلال فترة محددة' },
  { icon: 'chart', title: 'تقرير الأرباح', desc: 'إجمالي الأرباح والخسائر خلال فترة' },
  { icon: 'users', title: 'تقرير العملاء', desc: 'أفضل العملاء من حيث المبيعات والأرصدة' },
  { icon: 'warehouse', title: 'حركة المخزون', desc: 'حركة الأصناف داخل وخارج المخازن' },
]

export default function Reports() {
  const { products, salesInvoices, purchaseInvoices } = useData()
  const [activeReport, setActiveReport] = useState(null)

  const totalSales = salesInvoices.reduce((s, i) => s + i.net, 0)
  const totalPurchases = purchaseInvoices.reduce((s, i) => s + i.net, 0)
  const profit = totalSales - totalPurchases

  return (
    <div>
      <div className="page-header">
        <div><h1>التقارير</h1><p className="page-subtitle">تحليل الأداء والتقارير المالية</p></div>
      </div>

      {!activeReport ? (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon-box stat-blue"><Icon name="money" size={20} color="#1a237e" /></div>
              <div className="stat-body">
                <span className="stat-value">{totalSales.toLocaleString()} ر.س</span>
                <span className="stat-label">إجمالي المبيعات</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-box stat-teal"><Icon name="purchase" size={20} color="#00897b" /></div>
              <div className="stat-body">
                <span className="stat-value">{totalPurchases.toLocaleString()} ر.س</span>
                <span className="stat-label">إجمالي المشتريات</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-box stat-green"><Icon name="chart" size={20} color="#2e7d32" /></div>
              <div className="stat-body">
                <span className="stat-value" style={{ color: profit >= 0 ? 'var(--success)' : 'var(--danger)' }}>{profit.toLocaleString()} ر.س</span>
                <span className="stat-label">صافي الأرباح</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-box stat-orange"><Icon name="products" size={20} color="#e65100" /></div>
              <div className="stat-body">
                <span className="stat-value">{products.length}</span>
                <span className="stat-label">عدد الأصناف</span>
              </div>
            </div>
          </div>

          <div className="charts-row">
            <div className="card chart-card chart-wide">
              <div className="card-head"><h3>الأرباح الشهرية</h3></div>
              <div className="card-body chart-body">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={profitData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#999' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#999' }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}ك`} />
                    <Tooltip content={<TooltipBox />} />
                    <Bar dataKey="revenue" name="الإيرادات" fill="#1a237e" radius={[3, 3, 0, 0]} barSize={18} />
                    <Bar dataKey="cost" name="التكلفة" fill="#00bcd4" radius={[3, 3, 0, 0]} barSize={18} />
                    <Bar dataKey="profit" name="الأرباح" fill="#4caf50" radius={[3, 3, 0, 0]} barSize={18} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card chart-card">
              <div className="card-head"><h3>أفضل العملاء</h3></div>
              <div className="card-body" style={{ height: 280 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={salesByCustomer} cx="50%" cy="50%" outerRadius={90} dataKey="value" paddingAngle={2}>
                      {salesByCustomer.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                    </Pie>
                    <Tooltip formatter={v => `${v.toLocaleString()} ر.س`} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pie-legend">
                  {salesByCustomer.map((c, i) => (
                    <span key={i} className="pie-legend-item">
                      <span className="pie-legend-dot" style={{ background: COLORS[i] }} />
                      {c.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="charts-row">
            <div className="card chart-card chart-wide">
              <div className="card-head"><h3>الموردين</h3></div>
              <div className="card-body chart-body">
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={purchasesBySupplier} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 12, fill: '#999' }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}ك`} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: '#666' }} axisLine={false} tickLine={false} width={110} />
                    <Tooltip content={<TooltipBox />} />
                    <Bar dataKey="value" name="المشتريات" fill="#00bcd4" radius={[0, 4, 4, 0]} barSize={18} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card">
              <div className="card-head"><h3>المخزون</h3></div>
              <div className="card-body">
                {products.slice(0, 6).map(p => (
                  <div className="stock-row" key={p.id}>
                    <div className="stock-left">
                      <span className="stock-name">{p.name}</span>
                      <span className="stock-qty">{p.qty} {p.unit}</span>
                    </div>
                    <div className="stock-right">
                      <div className="stock-track">
                        <div className="stock-fill" style={{
                          width: `${Math.min((p.qty / (p.minStock * 5)) * 100, 100)}%`,
                          background: p.qty <= p.minStock ? 'var(--danger)' : p.qty <= p.minStock * 2 ? 'var(--warning)' : 'var(--success)',
                        }} />
                      </div>
                      {p.qty <= p.minStock && <span className="stock-warn">!</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, marginTop: 8 }}>التقارير المتاحة</h3>
          <div className="report-grid">
            {reports.map((r, i) => (
              <div className="report-card" key={i} onClick={() => setActiveReport(r)}>
                <div className="rc-icon"><Icon name={r.icon} size={22} color="#1a237e" /></div>
                <h4>{r.title}</h4>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div>
          <div className="page-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button className="btn btn-outline" onClick={() => setActiveReport(null)}><Icon name="back" size={16} /> رجوع</button>
              <h1 style={{ fontSize: 18 }}>{activeReport.title}</h1>
            </div>
          </div>
          <div className="card">
            <div className="card-body" style={{ textAlign: 'center', padding: 80, color: 'var(--text-muted)' }}>
              <Icon name={activeReport.icon} size={48} color="#ccc" />
              <h3 style={{ margin: '16px 0 8px', color: 'var(--text-primary)' }}>{activeReport.title}</h3>
              <p>{activeReport.desc}</p>
              <p style={{ marginTop: 12, fontSize: 12 }}>سيكون متاحاً عند ربط النظام بقاعدة بيانات</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
