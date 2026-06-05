export default function Field({ label, placeholder, type = "text", Icon, c, value, onChange, right }) {
  return (
    <div>
      <div style={{ fontSize:12, color:c.sub, marginBottom:6, fontWeight:700, letterSpacing:0.4 }}>{label}</div>
      <div style={{ display:"flex", alignItems:"center", gap:10, background:c.input, borderRadius:14, padding:"13px 16px", border:`1.5px solid ${c.cardB}`, transition:"border 0.2s" }}>
        {Icon && <Icon size={16} color={c.sub}/>}
        <input type={type} placeholder={placeholder} value={value} onChange={onChange}
          style={{ flex:1, border:"none", background:"transparent", color:c.text, fontSize:14, fontFamily:"inherit", outline:"none" }}/>
        {right}
      </div>
    </div>
  );
}
