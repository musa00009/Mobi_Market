import { MoreVertical } from "lucide-react";
import { T } from "../../theme/theme";

const COLORS = [
  ["#6C63FF", "#00D4FF"],
  ["#00D4FF", "#00E5A0"],
  ["#00E5A0", "#6C63FF"],
  ["#FF7849", "#FFD000"],
  ["#FF4E6A", "#FF7849"],
];

export default function TopSellingProducts({ dark, products = [] }) {
  const c = T(dark);

  // Sort by reviews (proxy for popularity) and take top 5
  const top = [...products]
    .sort((a, b) => (b.reviews || 0) - (a.reviews || 0))
    .slice(0, 5);

  return (
    <div style={{ background: c.card, borderRadius: 18, border: `1px solid ${c.cardB}`, padding: 24 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 13, color: c.sub, fontWeight: "500", marginBottom: 4 }}>Top Selling Products</div>
          <div style={{ fontSize: 14, color: c.text }}>Ranked by review count</div>
        </div>
        <span style={{ cursor: "pointer", color: c.sub }}><MoreVertical size={18} /></span>
      </div>

      {products.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px 0", color: c.sub, fontSize: 14 }}>
          No products listed yet.
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {top.map((product, idx) => {
            const [color1, color2] = COLORS[idx % COLORS.length];
            return (
              <div key={product.id || idx} style={{
                padding: "16px 0",
                borderBottom: idx < top.length - 1 ? `1px solid ${c.cardB}` : "none",
                display: "flex", justifyContent: "space-between", alignItems: "center", transition: "background 0.2s"
              }}
                onMouseEnter={e => e.currentTarget.style.background = c.bg2}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 0 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 8, flexShrink: 0,
                    background: `linear-gradient(135deg, ${color1}, ${color2})`,
                    display: "flex", alignItems: "center", justifyContent: "center", color: "#FFF", fontSize: 18
                  }}>📱</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: "600", color: c.text, marginBottom: 3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {product.name}
                    </div>
                    <div style={{ fontSize: 12, color: c.sub }}>{product.brand} · {product.condition_s || "New"}</div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 24, alignItems: "center", flexShrink: 0 }}>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 12, color: c.sub, marginBottom: 2 }}>Reviews</div>
                    <div style={{ fontSize: 13, fontWeight: "700", color: c.text }}>{product.reviews || 0}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 12, color: c.sub, marginBottom: 2 }}>Price</div>
                    <div style={{ fontSize: 13, fontWeight: "700", color: c.text }}>{product.price_f || `PKR ${product.price}`}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 12, color: c.sub, marginBottom: 2 }}>Rating</div>
                    <div style={{ fontSize: 13, fontWeight: "700", color: c.y }}>★ {product.rating || "—"}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
