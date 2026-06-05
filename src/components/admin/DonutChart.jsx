import { T } from "../../theme/theme";

export default function DonutChart({ dark }) {
  const c = T(dark);
  const bgColor = c.card;
  const textColor = c.text;
  const subtextColor = c.sub;
  const borderColor = c.cardB;

  const data = [
    { label: "iPhones", value: 1880, color: c.p, percentage: 42 },
    { label: "Electronics", value: 902, color: c.a, percentage: 20 },
    { label: "Clothes", value: 880, color: c.r, percentage: 20 },
  ];

  return (
    <div style={{
      background: bgColor,
      borderRadius: 18,
      border: `1px solid ${borderColor}`,
      padding: 24
    }}>
      {/* Header */}
      <div style={{ fontSize: 13, color: subtextColor, fontWeight: "500", marginBottom: 4 }}>Total Sales Statistics</div>
      <div style={{ fontSize: 20, fontWeight: "900", color: textColor, marginBottom: 24 }}>23,324</div>

      {/* Chart & Legend */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 32 }}>
        {/* SVG Donut Chart */}
        <svg width={140} height={140} viewBox="0 0 140 140" style={{ flex: 1, maxWidth: 140 }}>
          {/* Background circle */}
          <circle cx="70" cy="70" r="60" fill="none" stroke={c.bg2} strokeWidth="20" />
          
          {/* Data segments */}
          <circle cx="70" cy="70" r="60" fill="none" stroke={data[0].color} strokeWidth="20"
            strokeDasharray={`${(data[0].value / 3662) * 376.99} 376.99`}
            strokeDashoffset="0"
            style={{ transform: "rotate(-90deg)", transformOrigin: "70px 70px" }} />
          
          <circle cx="70" cy="70" r="60" fill="none" stroke={data[1].color} strokeWidth="20"
            strokeDasharray={`${(data[1].value / 3662) * 376.99} 376.99`}
            strokeDashoffset={`${-((data[0].value / 3662) * 376.99)}`}
            style={{ transform: "rotate(-90deg)", transformOrigin: "70px 70px" }} />
          
          <circle cx="70" cy="70" r="60" fill="none" stroke={data[2].color} strokeWidth="20"
            strokeDasharray={`${(data[2].value / 3662) * 376.99} 376.99`}
            strokeDashoffset={`${-(((data[0].value + data[1].value) / 3662) * 376.99)}`}
            style={{ transform: "rotate(-90deg)", transformOrigin: "70px 70px" }} />

          {/* Center text */}
          <text x="70" y="68" textAnchor="middle" style={{ fontSize: 16, fontWeight: "900", fill: textColor }}>
            +45%
          </text>
        </svg>

        {/* Legend */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
          {data.map((item) => (
            <div key={item.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: item.color }} />
                <span style={{ fontSize: 13, color: subtextColor, fontWeight: "500" }}>{item.label}</span>
              </div>
              <span style={{ fontSize: 13, fontWeight: "700", color: textColor }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
