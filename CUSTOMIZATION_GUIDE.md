# 🎨 Admin Dashboard - Customization Guide

## Quick Edits

### 1. Change Sidebar Menu Items

**File**: `src/components/admin/AdminSidebar.jsx`

**Find** (around line 15):
```javascript
const menuItems = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "products", label: "Products", Icon: Package },
  // ... etc
];
```

**Edit Example** - Add "Reports":
```javascript
const menuItems = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "products", label: "Products", Icon: Package },
  { id: "reports", label: "Reports", Icon: BarChart3 },  // NEW
  // ... rest
];
```

Then add handler in `AdminDashboard.jsx`:
```javascript
{activeMenu === "reports" && (
  <div style={{...}}>
    <h2>Reports</h2>
    <p>Your reports here...</p>
  </div>
)}
```

---

### 2. Change Summary Card Values

**File**: `src/pages/admin/AdminDashboard.jsx`

**Find** (around line 65):
```javascript
<SummaryCard
  title="Total Products Sales"
  value="202,324"
  growth={0.5}
  icon={BarChart3}
  dark={dark}
/>
```

**Edit Example** - Update values:
```javascript
<SummaryCard
  title="Monthly Revenue"           // New title
  value="$1,500,000"               // New value
  growth={12.8}                    // New growth %
  icon={DollarSign}                // New icon
  dark={dark}
/>
```

---

### 3. Change Color Palette

**Example**: Update chart colors in `RevenueChart.jsx`

**Find** (around line 50):
```javascript
background: i % 2 === 0
  ? "linear-gradient(180deg, #D5D5D5 0%, #E8E8E8 100%)"
  : "linear-gradient(180deg, #000000 0%, #333333 100%)",
```

**Edit** - Your custom colors:
```javascript
background: i % 2 === 0
  ? "linear-gradient(180deg, #6C63FF 0%, #9B8FFF 100%)"  // Purple
  : "linear-gradient(180deg, #FF9999 0%, #FFB3B3 100%)",  // Pink
```

---

### 4. Update Mock Data

**File**: `src/components/admin/RecentOrdersTable.jsx`

**Find** (around line 30):
```javascript
const orders = [
  { id: "#203523", product: "Apple Pro Max", date: "28 Mar 2025", ... },
  // ...
];
```

**Edit** - Add your own orders:
```javascript
const orders = [
  { 
    id: "#204001", 
    product: "Samsung Galaxy S24", 
    date: "30 Mar 2025", 
    method: "Visa", 
    amount: "$899.00", 
    status: "Complete" 
  },
  // ... your orders
];
```

---

### 5. Change Sidebar Active Color

**File**: `src/components/admin/AdminSidebar.jsx`

**Find** (around line 7):
```javascript
const activeBg = "#070708";
const activeText = "#FFFFFF";
```

**Edit** - Your brand colors:
```javascript
const activeBg = "#6C63FF";    // Purple instead of black
const activeText = "#FFFFFF";
```

---

### 6. Update Donut Chart Data

**File**: `src/components/admin/DonutChart.jsx`

**Find** (around line 14):
```javascript
const data = [
  { label: "iPhones", value: 1880, color: "#070708", percentage: 42 },
  { label: "Electronics", value: 902, color: "#6C63FF", percentage: 20 },
  { label: "Clothes", value: 880, color: "#FF9999", percentage: 20 },
];
```

**Edit** - Your categories:
```javascript
const data = [
  { label: "Mobile Phones", value: 2500, color: "#070708", percentage: 50 },
  { label: "Tablets", value: 1000, color: "#6C63FF", percentage: 20 },
  { label: "Accessories", value: 750, color: "#FF9999", percentage: 15 },
  { label: "Wearables", value: 500, color: "#6EF425", percentage: 10 },
];
```

Then update the SVG segments accordingly.

---

### 7. Change Top Navbar Brand Name

**File**: `src/components/admin/AdminNavbar.jsx`

**Find** (around line 30):
```javascript
<div style={{ fontSize: 18, fontWeight: "800", color: textColor }}>Ecomora Admin</div>
```

**Edit** - Your brand:
```javascript
<div style={{ fontSize: 18, fontWeight: "800", color: textColor }}>MobiMarket Admin Portal</div>
```

---

### 8. Change Status Badge Colors

**File**: `src/components/admin/RecentOrdersTable.jsx`

**Find** (around line 100):
```javascript
const getStatusColor = (status) => {
  switch (status) {
    case "Complete": return { bg: "#D4EDDA", text: "#155724" };
    case "In Progress": return { bg: "#FFF3CD", text: "#856404" };
    case "Waiting": return { bg: "#F8D7DA", text: "#721C24" };
    default: return { bg: "#E2E3E5", text: "#383D41" };
  }
};
```

**Edit** - Your colors:
```javascript
const getStatusColor = (status) => {
  switch (status) {
    case "Complete": return { bg: "#C8E6C9", text: "#1B5E20" };
    case "In Progress": return { bg: "#BBDEFB", text: "#0D47A1" };
    case "Waiting": return { bg: "#FFCCBC", text: "#BF360C" };
    default: return { bg: "#E0E0E0", text: "#424242" };
  }
};
```

---

### 9. Add New Summary Card

**File**: `src/pages/admin/AdminDashboard.jsx`

**Find** (around line 75):
```javascript
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
  <SummaryCard ... />
  <SummaryCard ... />
  <SummaryCard ... />
</div>
```

**Add**:
```javascript
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
  <SummaryCard ... />
  <SummaryCard ... />
  <SummaryCard ... />
  
  {/* NEW CARD */}
  <SummaryCard
    title="New Customers"
    value="1,234"
    growth={15.2}
    icon={Users}
    dark={dark}
  />
</div>
```

---

### 10. Change Chart Title

**File**: `src/components/admin/RevenueChart.jsx`

**Find** (around line 25):
```javascript
<div style={{ fontSize: 13, color: subtextColor, fontWeight: "500", marginBottom: 4 }}>Total Products Sales</div>
```

**Edit**:
```javascript
<div style={{ fontSize: 13, color: subtextColor, fontWeight: "500", marginBottom: 4 }}>Monthly Revenue Trends</div>
```

---

## Advanced Customizations

### A. Replace Mock Data with API

**Example**: Fetch real data in AdminDashboard.jsx

```javascript
import { useEffect, useState } from "react";

export default function AdminDashboard({ dark, setDark }) {
  const [dashboardData, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch from your backend
    fetch("/api/admin/dashboard")
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {/* Pass real data to components */}
      <SummaryCard
        title={dashboardData.salesTitle}
        value={dashboardData.salesValue}
        growth={dashboardData.salesGrowth}
        icon={BarChart3}
        dark={dark}
      />
    </div>
  );
}
```

---

### B. Add a New Chart Component

**Example**: Create `src/components/admin/LineChart.jsx`

```javascript
export default function LineChart({ dark }) {
  const bgColor = dark ? "#1A1A1E" : "#FFFFFF";
  const textColor = dark ? "#FFFFFF" : "#000000";

  return (
    <div style={{
      background: bgColor,
      borderRadius: 12,
      padding: 24
    }}>
      <h3 style={{ color: textColor, marginBottom: 20 }}>Monthly Trends</h3>
      
      {/* Your chart SVG or canvas */}
      <svg width="100%" height={300} viewBox="0 0 400 300">
        {/* Draw your line chart */}
      </svg>
    </div>
  );
}
```

Then import and use in AdminDashboard.

---

### C. Add Filtering to Table

**Example**: Add filter state to RecentOrdersTable

```javascript
const [statusFilter, setStatusFilter] = useState("All");

const filteredOrders = statusFilter === "All" 
  ? orders 
  : orders.filter(o => o.status === statusFilter);

return (
  <div>
    {/* Filter buttons */}
    <div style={{ marginBottom: 16, display: "flex", gap: 8 }}>
      {["All", "Complete", "In Progress", "Waiting"].map(s => (
        <button
          key={s}
          onClick={() => setStatusFilter(s)}
          style={{
            padding: "8px 16px",
            borderRadius: 6,
            background: statusFilter === s ? "#070708" : "#f0f0f0",
            color: statusFilter === s ? "#fff" : "#000",
            border: "none",
            cursor: "pointer"
          }}
        >
          {s}
        </button>
      ))}
    </div>

    {/* Table with filtered data */}
    <table>
      {/* Render filteredOrders */}
    </table>
  </div>
);
```

---

### D. Add Dark Mode Toggle

Already works! The dark mode is passed from App.jsx and fully functional.

To add a toggle button in the navbar:

**File**: `src/components/admin/AdminNavbar.jsx`

**Add** before the closing div:
```javascript
<button onClick={() => setDark(!dark)} style={{
  width: 40,
  height: 40,
  borderRadius: 8,
  background: inputBg,
  border: `1px solid ${borderColor}`,
  cursor: "pointer"
}}>
  {dark ? "☀️" : "🌙"}
</button>
```

---

## Common Customizations Checklist

- [ ] Change dashboard title
- [ ] Update sidebar menu items
- [ ] Modify color scheme
- [ ] Update KPI card values
- [ ] Change chart data
- [ ] Update table data
- [ ] Add new sections
- [ ] Integrate with backend API
- [ ] Add export functionality
- [ ] Implement search filtering

---

## Testing After Changes

```bash
# In terminal where npm start is running
# Just save the file, it will hot-reload

# Or manually refresh browser
# Ctrl+R (Windows/Linux) or Cmd+R (Mac)
```

---

## If Something Breaks

1. **Check console errors**: Press F12 → Console tab
2. **Verify syntax**: Look for typos in code
3. **Check imports**: Make sure all icons are imported
4. **Compare with original**: Reference the original file
5. **Restore backup**: Git restore or manual undo

---

## File Quick Reference

```
src/components/admin/
├── AdminNavbar.jsx          → Change navbar (search, buttons, etc)
├── AdminSidebar.jsx         → Change menu items & colors
├── SummaryCard.jsx          → Change card styling
├── RevenueChart.jsx         → Change bar chart data/colors
├── DonutChart.jsx           → Change pie chart data
├── RecentOrdersTable.jsx    → Change table data/styling
└── TopSellingProducts.jsx   → Change product list

src/pages/admin/
└── AdminDashboard.jsx       → Add new sections, routing
```

---

## Pro Tips

✅ Always keep dark mode in mind when changing colors  
✅ Use consistent spacing (multiples of 4px or 8px)  
✅ Test on both light and dark modes  
✅ Keep component props minimal  
✅ Comment your changes  
✅ Use meaningful variable names  
✅ Test responsive layout  

Happy customizing! 🎨
