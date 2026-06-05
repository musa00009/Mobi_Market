import { MoreVertical } from "lucide-react";
import { T } from "../../theme/theme";

export default function RevenueChart({ dark }) {
  const c = T(dark);
  const bgColor = c.card;
  const textColor = c.text;
  const subtextColor = c.sub;
  const borderColor = c.cardB;
  const gridColor = c.bg2;

  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN"];
  const data = [45, 52, 48, 61, 55, 67];
  const maxValue = 70;

  return (
    <div style={{
      background: bgColor,
      borderRadius: 18,
      border: `1px solid ${borderColor}`,
      padding: 24
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 13, color: subtextColor, fontWeight: "500", marginBottom: 4 }}>Total Products Sales</div>
          <div style={{ fontSize: 20, fontWeight: "900", color: textColor }}>$500,324</div>
        </div>
        <div style={{ cursor: "pointer", color: subtextColor }}>
          <MoreVertical size={18} />
        </div>
      </div>

      {/* Chart */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-around", height: 180, gap: 8, marginBottom: 20 }}>
        {data.map((value, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, gap: 8 }}>
            <div style={{
              width: "100%",
              height: `${(value / maxValue) * 160}px`,
              borderRadius: "6px 6px 0 0",
              background: i % 2 === 0
                ? `linear-gradient(180deg, ${c.a} 0%, ${c.cardH} 100%)`
                : `linear-gradient(180deg, ${c.p} 0%, ${c.cardH} 100%)`,
              transition: "all 0.3s"
            }}
            onMouseEnter={e => {
              e.target.style.opacity = "0.8";
            }}
            onMouseLeave={e => {
              e.target.style.opacity = "1";
            }}
            />
            <span style={{ fontSize: 12, fontWeight: "500", color: subtextColor }}>{months[i]}</span>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div style={{ display: "flex", gap: 24, paddingTop: 12, borderTop: `1px solid ${borderColor}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 12, height: 12, borderRadius: 3, background: c.p }} />
          <span style={{ fontSize: 12, color: subtextColor }}>Profit Revenue</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 12, height: 12, borderRadius: 3, background: c.muted }} />
          <span style={{ fontSize: 12, color: subtextColor }}>Total Profit</span>
        </div>
      </div>
    </div>
  );
}
