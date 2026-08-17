import { NavLink } from 'react-router-dom'
import { Icon } from '../Icons'

const navItems = [
  {
    section: 'الرئيسية',
    items: [
      { path: '/dashboard', label: 'لوحة التحكم', icon: 'dashboard' },
    ],
  },
  {
    section: 'المخازن',
    items: [
      { path: '/inventory/products', label: 'الأصناف', icon: 'products' },
      { path: '/inventory/warehouses', label: 'المخازن', icon: 'warehouse' },
    ],
  },
  {
    section: 'المبيعات',
    items: [
      { path: '/sales/invoices', label: 'فواتير البيع', icon: 'sale' },
      { path: '/customers', label: 'العملاء', icon: 'users' },
    ],
  },
  {
    section: 'المشتريات',
    items: [
      { path: '/purchases/invoices', label: 'فواتير الشراء', icon: 'purchase' },
      { path: '/suppliers', label: 'الموردين', icon: 'supplier' },
    ],
  },
  {
    section: 'التقارير',
    items: [
      { path: '/reports', label: 'التقارير', icon: 'report' },
    ],
  },
]

export default function Sidebar({ isOpen, onToggle }) {
  return (
    <>
      <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">W</div>
          <div>
            <h2>WareSys</h2>
            <small>نظام إدارة المخازن</small>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((section, i) => (
            <div key={i}>
              <div className="nav-section">{section.section}</div>
              {section.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `nav-item ${isActive ? 'active' : ''}`
                  }
                >
                  <Icon name={item.icon} size={18} />
                  {item.label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          v1.0.0
        </div>
      </aside>

      <div
        className={`sidebar-overlay ${isOpen ? 'visible' : ''}`}
        onClick={onToggle}
      />
    </>
  )
}
