export const products = [
  { id: 1, code: 'P-001', name: 'زيت محرك 10W-30', category: 'زيوت', unit: 'لتر', costPrice: 25, salePrice: 35, qty: 150, minStock: 20, warehouse: 'المخزن الرئيسي' },
  { id: 2, code: 'P-002', name: 'فلتر زيت', category: 'فلاتر', unit: 'قطعة', costPrice: 15, salePrice: 22, qty: 80, minStock: 30, warehouse: 'المخزن الرئيسي' },
  { id: 3, code: 'P-003', name: 'بطارية سيارة 60Ah', category: 'بطاريات', unit: 'قطعة', costPrice: 180, salePrice: 250, qty: 30, minStock: 10, warehouse: 'المخزن الرئيسي' },
  { id: 4, code: 'P-004', name: 'إطار سيارة مقاس 16', category: 'إطارات', unit: 'قطعة', costPrice: 300, salePrice: 420, qty: 45, minStock: 15, warehouse: 'المخزن الرئيسي' },
  { id: 5, code: 'P-005', name: 'فرامل أمامية', category: 'فرامل', unit: 'طقم', costPrice: 80, salePrice: 120, qty: 25, minStock: 10, warehouse: 'المخزن الرئيسي' },
  { id: 6, code: 'P-006', name: 'زيت فرامل', category: 'زيوت', unit: 'لتر', costPrice: 12, salePrice: 18, qty: 200, minStock: 40, warehouse: 'المخزن الرئيسي' },
  { id: 7, code: 'P-007', name: 'فلتر هواء', category: 'فلاتر', unit: 'قطعة', costPrice: 20, salePrice: 30, qty: 60, minStock: 20, warehouse: 'المخزن الرئيسي' },
  { id: 8, code: 'P-008', name: 'شمعة احتراق', category: 'كهرباء', unit: 'طقم', costPrice: 35, salePrice: 55, qty: 40, minStock: 15, warehouse: 'المخزن الرئيسي' },
]

export const warehouses = [
  { id: 1, name: 'المخزن الرئيسي', location: 'المنطقة الصناعية', manager: 'محمد أحمد', items: 120, capacity: '80%' },
  { id: 2, name: 'مخزن فرعي 1', location: 'شارع الجمهورية', manager: 'خالد علي', items: 45, capacity: '40%' },
  { id: 3, name: 'مخزن التجزئة', location: 'المعرض الرئيسي', manager: 'سامي حسن', items: 30, capacity: '25%' },
]

export const customers = [
  { id: 1, code: 'C-001', name: 'شركة النصر للتجارة', phone: '0123456789', email: 'info@nasr.com', balance: 15000, creditLimit: 50000, totalSales: 120000 },
  { id: 2, code: 'C-002', name: 'مؤسسة الفهد', phone: '0123456790', email: 'info@alfahd.com', balance: 5000, creditLimit: 30000, totalSales: 85000 },
  { id: 3, code: 'C-003', name: 'معرض السيارات الحديث', phone: '0123456791', email: 'info@hadith.com', balance: 0, creditLimit: 20000, totalSales: 45000 },
  { id: 4, code: 'C-004', name: 'شركة الأمل للتوزيع', phone: '0123456792', email: 'info@alamal.com', balance: 22000, creditLimit: 60000, totalSales: 200000 },
  { id: 5, code: 'C-005', name: 'محمد عبدالله', phone: '0123456793', email: 'mohamed@email.com', balance: 0, creditLimit: 5000, totalSales: 15000 },
]

export const suppliers = [
  { id: 1, code: 'S-001', name: 'شركة المصادر المتحدة', phone: '0123456780', email: 'info@musader.com', balance: 0, totalPurchases: 350000 },
  { id: 2, code: 'S-002', name: 'مؤسسة البترول الخليجية', phone: '0123456781', email: 'info@petro.com', balance: 45000, totalPurchases: 280000 },
  { id: 3, code: 'S-003', name: 'شركة الإطارات الممتازة', phone: '0123456782', email: 'info@tires.com', balance: 12000, totalPurchases: 190000 },
  { id: 4, code: 'S-004', name: 'مستودع قطع الغيار', phone: '0123456783', email: 'info@spare.com', balance: 0, totalPurchases: 95000 },
]

export const salesInvoices = [
  { id: 1, no: 'INV-2024-001', customer: 'شركة النصر للتجارة', date: '2024-01-15', total: 12500, discount: 500, net: 12000, paid: 12000, status: 'confirmed' },
  { id: 2, no: 'INV-2024-002', customer: 'مؤسسة الفهد', date: '2024-01-18', total: 8500, discount: 0, net: 8500, paid: 3500, status: 'confirmed' },
  { id: 3, no: 'INV-2024-003', customer: 'شركة الأمل للتوزيع', date: '2024-01-20', total: 22000, discount: 1000, net: 21000, paid: 0, status: 'draft' },
  { id: 4, no: 'INV-2024-004', customer: 'معرض السيارات الحديث', date: '2024-01-22', total: 5600, discount: 200, net: 5400, paid: 5400, status: 'confirmed' },
  { id: 5, no: 'INV-2024-005', customer: 'محمد عبدالله', date: '2024-01-25', total: 3200, discount: 0, net: 3200, paid: 3200, status: 'confirmed' },
  { id: 6, no: 'INV-2024-006', customer: 'شركة النصر للتجارة', date: '2024-02-01', total: 18000, discount: 800, net: 17200, paid: 0, status: 'cancelled' },
]

export const purchaseInvoices = [
  { id: 1, no: 'PUR-2024-001', supplier: 'شركة المصادر المتحدة', date: '2024-01-10', total: 45000, discount: 2000, net: 43000, paid: 43000, status: 'confirmed' },
  { id: 2, no: 'PUR-2024-002', supplier: 'مؤسسة البترول الخليجية', date: '2024-01-14', total: 28000, discount: 0, net: 28000, paid: 15000, status: 'confirmed' },
  { id: 3, no: 'PUR-2024-003', supplier: 'شركة الإطارات الممتازة', date: '2024-01-19', total: 15000, discount: 500, net: 14500, paid: 0, status: 'draft' },
  { id: 4, no: 'PUR-2024-004', supplier: 'مستودع قطع الغيار', date: '2024-02-05', total: 8500, discount: 0, net: 8500, paid: 8500, status: 'confirmed' },
]

export const recentActivities = [
  { id: 1, action: 'فاتورة بيع جديدة', ref: 'INV-2024-005', user: 'أحمد علي', time: 'منذ 15 دقيقة', amount: 3200 },
  { id: 2, action: 'إضافة صنف جديد', ref: 'فلتر هواء', user: 'أحمد علي', time: 'منذ 1 ساعة', amount: null },
  { id: 3, action: 'تسديد دفعة', ref: 'مؤسسة الفهد', user: 'خالد عمر', time: 'منذ 2 ساعات', amount: 3500 },
  { id: 4, action: 'فاتورة شراء', ref: 'PUR-2024-003', user: 'محمد حسن', time: 'منذ 3 ساعات', amount: 14500 },
  { id: 5, action: 'جرد مخزون', ref: 'المخزن الرئيسي', user: 'أحمد علي', time: 'منذ 5 ساعات', amount: null },
]
