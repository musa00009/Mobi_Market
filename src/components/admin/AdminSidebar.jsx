import { LayoutDashboard, Package, ShoppingCart, Users, BarChart3, Settings, ChevronRight, Shield } from "lucide-react";
import { T } from "../../theme/theme";

export default function AdminSidebar({ activeMenu, setActiveMenu, dark }) {
  const c = T(dark);
  const bgColor = c.bg;
  const textColor = c.text;
  const hoverBg = c.bg2;
  const activeBg = c.p;
  const activeText = "#FFFFFF";
  const borderColor = c.cardB;

  const menuItems = [
    { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
    { id: "products", label: "Products", Icon: Package },
    { id: "purchases", label: "Purchases", Icon: ShoppingCart },
    { id: "customers", label: "Customers", Icon: Users },
    { id: "admins", label: "Admins", Icon: Shield },
    { id: "analytics", label: "Analytics", Icon: BarChart3 }
  ];

  return (
    <div id="app-sidebar" style={{
      width: 232,
      borderRight: `1px solid ${c.cardB}`,
      background: c.nav,
      padding: "24px 16px",
      display: "flex",
      flexDirection: "column",
      gap: 8,
      flexShrink: 0,
      position: "fixed",
      top: 92,
      left: 0,
      height: "calc(100vh - 92px)",
      overflowY: "auto",
      zIndex: 40
    }}>
      {/* Menu Items */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        {menuItems.map(({ id, label, Icon }) => {
          const active = activeMenu === id;
          return (
            <button
              key={id}
              onClick={() => setActiveMenu(id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "12px 14px",
                borderRadius: 14,
                border: `1px solid ${active ? c.p : c.cardB}`,
                background: active ? `${c.p}18` : "transparent",
                color: active ? c.p : c.text,
                fontWeight: active ? 700 : 600,
                fontSize: 15,
                position: "relative",
                textAlign: "left",
                width: "100%",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
              onMouseEnter={e => {
                if (!active) {
                  e.currentTarget.style.background = c.input;
                }
              }}
              onMouseLeave={e => {
                if (!active) {
                  e.currentTarget.style.background = "transparent";
                }
              }}
            >
              <Icon size={20} strokeWidth={active ? 2.2 : 1.8} />
              <span style={{ flex: 1 }}>{label}</span>
              {active && <ChevronRight size={16} />}
            </button>
          );
        })}
      </div>

    </div>
  );
}
