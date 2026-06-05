export default function SettingRow({ Icon, label, c, right, onClick, last }) {
  return (
    <div
      onClick={onClick}
      style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"14px 16px", borderBottom:last ? "none" : `1px solid ${c.cardB}`, cursor:onClick ? "pointer" : "default" }}
    >
      <div style={{ display:"flex", gap:12, alignItems:"center" }}>
        <div style={{ width:36, height:36, borderRadius:11, background:c.input, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <Icon size={17} color={c.sub}/>
        </div>
        <div style={{ fontSize:14, fontWeight:600, color:c.text }}>{label}</div>
      </div>
      {right}
    </div>
  );
}
