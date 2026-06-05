import { TrendingUp, TrendingDown } from "lucide-react";
import { T } from "../../theme/theme";

export default function SummaryCard({ title, value, growth, icon: Icon, dark }) {
  const c = T(dark);
  const bgColor = c.card;
  const textColor = c.text;
  const subtextColor = c.sub;
  const borderColor = c.cardB;
  const isPositive = growth >= 0;
  const growthColor = isPositive ? c.g : c.r;

  return (
    <div style={{
      background: bgColor,
      borderRadius: 18,
      border: `1px solid ${borderColor}`,
      padding: 24,
      display: "flex",
      flexDirection: "column",
      gap: 16,
      transition: "all 0.3s"
    }}
    onMouseEnter={e => {
      if (!dark) {
        e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)";
      }
    }}
    onMouseLeave={e => {
      e.currentTarget.style.boxShadow = "none";
    }}>
      {/* Header with icon */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontSize: 13, color: subtextColor, fontWeight: "500", marginBottom: 8 }}>{title}</div>
          <div style={{ fontSize: 32, fontWeight: "900", color: textColor, letterSpacing: "-0.5px" }}>{value}</div>
        </div>
        {Icon && (
          <div style={{
            width: 48,
            height: 48,
            borderRadius: 10,
            background: c.bg2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <Icon size={24} color={subtextColor} />
          </div>
        )}
      </div>

      {/* Growth indicator */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          padding: "4px 10px",
          borderRadius: 6,
          background: isPositive ? "rgba(0, 229, 160, 0.15)" : "rgba(255, 78, 106, 0.15)"
        }}>
          {isPositive ? <TrendingUp size={14} color={growthColor} /> : <TrendingDown size={14} color={growthColor} />}
          <span style={{ fontSize: 12, fontWeight: "600", color: growthColor }}>
            {isPositive ? "+" : ""}{growth}%
          </span>
        </div>
        <span style={{ fontSize: 12, color: subtextColor }}>vs last month</span>
      </div>
    </div>
  );
}
