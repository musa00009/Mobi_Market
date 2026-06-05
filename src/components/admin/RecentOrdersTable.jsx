import { useState } from "react";
import { MoreVertical, ChevronLeft, ChevronRight } from "lucide-react";
import { T } from "../../theme/theme";

const PAGE_SIZE = 5;

export default function RecentOrdersTable({ dark, orders = [] }) {
  const c = T(dark);
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(orders.length / PAGE_SIZE));
  const paginated  = orders.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const getStatusColor = (status) => {
    switch (status) {
      case "Complete":    return { bg: "rgba(0, 229, 160, 0.15)", text: c.g };
      case "In Progress": return { bg: "rgba(255, 216, 0, 0.15)",  text: c.y };
      case "Waiting":     return { bg: "rgba(108,99,255,0.15)",     text: c.p };
      case "Cancelled":   return { bg: "rgba(255, 78, 106, 0.15)", text: c.r };
      default:            return { bg: c.bg2, text: c.sub };
    }
  };

  return (
    <div style={{ background: c.card, borderRadius: 18, border: `1px solid ${c.cardB}`, padding: 24 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 13, color: c.sub, fontWeight: "500", marginBottom: 4 }}>Recent Orders</div>
          <div style={{ fontSize: 16, fontWeight: "700", color: c.text }}>Live platform purchase activity</div>
        </div>
        <span style={{ cursor: "pointer", color: c.sub }}><MoreVertical size={18} /></span>
      </div>

      {/* Table */}
      <div style={{ overflowX: "auto" }}>
        {orders.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 0", color: c.sub, fontSize: 14 }}>
            No orders yet. Purchases will appear here in real time.
          </div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${c.cardB}` }}>
                {["ORDER REF", "PRODUCT", "BUYER", "DATE", "PAYMENT", "AMOUNT", "STATUS"].map(h => (
                  <th key={h} style={{ padding: "12px 8px", textAlign: "left", fontSize: 12, fontWeight: "700", color: c.sub, textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.map((order, idx) => {
                const sc = getStatusColor(order.status);
                return (
                  <tr key={order.id || idx}
                    style={{ borderBottom: idx < paginated.length - 1 ? `1px solid ${c.cardB}` : "none", transition: "background 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.background = c.bg2}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  >
                    <td style={{ padding: "14px 8px", fontSize: 13, fontWeight: "600", color: c.text, whiteSpace: "nowrap" }}>{order.order_ref}</td>
                    <td style={{ padding: "14px 8px", fontSize: 13, color: c.text }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: 6, background: `linear-gradient(135deg, ${c.p}, ${c.a})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#FFF", fontSize: 14, flexShrink: 0 }}>📱</div>
                        <span style={{ maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{order.product_name}</span>
                      </div>
                    </td>
                    <td style={{ padding: "14px 8px", fontSize: 12, color: c.sub, maxWidth: 140, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{order.buyer_name || order.buyer_email}</td>
                    <td style={{ padding: "14px 8px", fontSize: 12, color: c.sub, whiteSpace: "nowrap" }}>
                      {order.created_at ? new Date(order.created_at).toLocaleDateString("en-PK", { day: "2-digit", month: "short", year: "numeric" }) : "—"}
                    </td>
                    <td style={{ padding: "14px 8px", fontSize: 13, color: c.text }}>{order.payment_method}</td>
                    <td style={{ padding: "14px 8px", fontSize: 13, fontWeight: "600", color: c.text, whiteSpace: "nowrap" }}>{order.amount_f || `PKR ${order.amount}`}</td>
                    <td style={{ padding: "14px 8px" }}>
                      <span style={{ display: "inline-block", padding: "4px 10px", borderRadius: 6, fontSize: 12, fontWeight: "600", background: sc.bg, color: sc.text, whiteSpace: "nowrap" }}>{order.status}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {orders.length > 0 && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 20, paddingTop: 16, borderTop: `1px solid ${c.cardB}` }}>
          <span style={{ fontSize: 12, color: c.sub }}>
            Showing {Math.min((page - 1) * PAGE_SIZE + 1, orders.length)}–{Math.min(page * PAGE_SIZE, orders.length)} of {orders.length} orders
          </span>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              style={{ width: 32, height: 32, borderRadius: 6, background: c.card, border: `1px solid ${c.cardB}`, cursor: page === 1 ? "default" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: page === 1 ? c.muted : c.sub, opacity: page === 1 ? 0.5 : 1 }}>
              <ChevronLeft size={16} />
            </button>
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              style={{ width: 32, height: 32, borderRadius: 6, background: c.card, border: `1px solid ${c.cardB}`, cursor: page === totalPages ? "default" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: page === totalPages ? c.muted : c.sub, opacity: page === totalPages ? 0.5 : 1 }}>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
