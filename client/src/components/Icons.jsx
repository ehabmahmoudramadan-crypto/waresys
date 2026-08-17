export function Icon({ name, size = 18, color = 'currentColor', ...props }) {
  const icons = {
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5" fill="currentColor"/><rect x="14" y="3" width="7" height="4" rx="1.5" fill="currentColor"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="currentColor"/><rect x="14" y="11" width="7" height="10" rx="1.5" fill="currentColor"/></>,
    products: <><rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.8" fill="none"/><path d="M8 10h8M8 14h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></>,
    warehouse: <><path d="M3 21V8l9-5 9 5v13" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/><path d="M9 21v-6h6v6" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></>,
    sale: <><rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.8" fill="none"/><path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></>,
    customer: <><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.8" fill="none"/><path d="M2 21v-2a5 5 0 0110 0v2" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round"/><circle cx="17" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/><path d="M15 21v-1.5a4 4 0 018 0V21" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/></>,
    supplier: <><rect x="1" y="6" width="15" height="11" rx="2" stroke="currentColor" strokeWidth="1.8" fill="none"/><path d="M16 10h4l3 3v4h-7" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/><circle cx="5.5" cy="19.5" r="2.5" stroke="currentColor" strokeWidth="1.8" fill="none"/><circle cx="18.5" cy="19.5" r="2.5" stroke="currentColor" strokeWidth="1.8" fill="none"/></>,
    purchase: <><path d="M4 4h2l3 10h8l2-7H7" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/><circle cx="9" cy="19" r="1.5" fill="currentColor"/><circle cx="17" cy="19" r="1.5" fill="currentColor"/></>,
    report: <><path d="M3 3v18h18" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/><path d="M7 14l4-4 3 2 5-5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></>,
    chart: <><rect x="3" y="12" width="4" height="9" rx="1" fill="currentColor"/><rect x="10" y="7" width="4" height="14" rx="1" fill="currentColor"/><rect x="17" y="3" width="4" height="18" rx="1" fill="currentColor"/></>,
    search: <><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M16 16l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></>,
    plus: <><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></>,
    edit: <><path d="M14 3l3 3L6 17H3v-3L14 3z" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></>,
    trash: <><path d="M4 7h16M10 11v6M14 11v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><path d="M5 7l1 12a2 2 0 002 2h8a2 2 0 002-2l1-12" stroke="currentColor" strokeWidth="1.8" fill="none"/><path d="M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3" stroke="currentColor" strokeWidth="1.8" fill="none"/></>,
    close: <><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></>,
    eye: <><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" stroke="currentColor" strokeWidth="1.8" fill="none"/><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" fill="none"/></>,
    download: <><path d="M12 3v12M7 12l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></>,
    menu: <><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></>,
    bell: <><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="1.8" fill="none"/><path d="M13.73 21a2 2 0 01-3.46 0" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round"/></>,
    back: <><path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></>,
    check: <><path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></>,
    warning: <><path d="M12 2L2 20h20L12 2z" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinejoin="round"/><path d="M12 9v5M12 17v0" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></>,
    info: <><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" fill="none"/><path d="M12 16v-4M12 8h0" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></>,
    money: <><rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" fill="none"/><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" fill="none"/><path d="M6 8h.01M18 8h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></>,
    stock: <><rect x="2" y="3" width="20" height="18" rx="2" stroke="currentColor" strokeWidth="1.8" fill="none"/><path d="M2 9h20" stroke="currentColor" strokeWidth="1.8"/><path d="M9 15h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></>,
    users: <><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.8" fill="none"/><path d="M2 21v-2a5 5 0 0110 0v2" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round"/><circle cx="17" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/><path d="M15 21v-1.5a4 4 0 018 0V21" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/></>,
    arrowUp: <><path d="M7 17l5-5 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></>,
    arrowDown: <><path d="M7 7l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></>,
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" color={color} {...props}>
      {icons[name]}
    </svg>
  )
}
