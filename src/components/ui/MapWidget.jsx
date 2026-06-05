import { useState } from "react";
import { MapPin } from "lucide-react";

export default function MapWidget({ c, dark }) {
  const [activePin, setPin] = useState(null);
  const pins = [
    { x:22, y:36, name:"Ali Raza",  phones:3, city:"Gulberg" },
    { x:58, y:60, name:"Hassan",    phones:7, city:"DHA" },
    { x:70, y:24, name:"Sara",      phones:2, city:"Model Town" },
    { x:16, y:70, name:"Usman",     phones:5, city:"Johar Town" },
    { x:80, y:50, name:"Bilal",     phones:4, city:"Bahria" },
  ];

  return (
    <div
      style={{ borderRadius:22, overflow:"hidden", height:220, position:"relative", background:dark ? c.bg2 : "#C8D8FF", border:`1px solid ${c.cardB}`, transition:"transform 0.2s, box-shadow 0.2s" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 32px ${c.p}22`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
    >
      {[1,2,3].map(i => <div key={i} style={{ position:"absolute", left:`${i*25}%`, top:0, bottom:0, width:1, background:`${c.p}08` }}/>)}
      {[1,2].map(i => <div key={i} style={{ position:"absolute", top:`${i*33}%`, left:0, right:0, height:1, background:`${c.p}08` }}/>)}
      <div style={{ position:"absolute", top:"46%", left:0, right:0, height:6, background:dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,200,0.06)", borderRadius:3 }}/>
      <div style={{ position:"absolute", left:"35%", top:0, bottom:0, width:6, background:dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,200,0.06)", borderRadius:3 }}/>

      {pins.map((pin, i) => (
        <div key={i} onClick={() => setPin(activePin === i ? null : i)} style={{ position:"absolute", left:`${pin.x}%`, top:`${pin.y}%`, transform:"translate(-50%,-100%)", zIndex:activePin===i ? 4 : 2, cursor:"pointer" }}>
          <div style={{ background:activePin===i ? c.a : c.p, color:"#FFF", borderRadius:"10px 10px 10px 0", padding:"4px 9px", fontSize:9, fontWeight:800, boxShadow:`0 4px 14px ${activePin===i ? c.a : c.p}55`, whiteSpace:"nowrap", transition:"all 0.2s" }}>
            {activePin===i ? `${pin.name} · ${pin.city} · ${pin.phones} phones` : `${pin.phones} 📱`}
          </div>
          <div style={{ width:8, height:8, background:activePin===i ? c.a : c.p, borderRadius:"50%", margin:"0 auto" }}/>
        </div>
      ))}

      <div style={{ position:"absolute", left:"40%", top:"44%", transform:"translate(-50%,-50%)", zIndex:3 }}>
        <div style={{ width:22, height:22, borderRadius:"50%", background:`${c.a}22`, display:"flex", alignItems:"center", justifyContent:"center", animation:"pulse 2s infinite" }}>
          <div style={{ width:14, height:14, borderRadius:"50%", background:c.a, border:"2.5px solid #FFF", boxShadow:`0 0 0 4px ${c.a}44` }}/>
        </div>
      </div>

      <div style={{ position:"absolute", bottom:0, left:0, right:0, background:dark ? "rgba(8,9,15,0.9)" : "rgba(255,255,255,0.92)", backdropFilter:"blur(14px)", padding:"10px 16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <MapPin size={14} color={c.p}/>
          <div>
            <div style={{ fontSize:12, fontWeight:700, color:c.text }}>Lahore, Punjab</div>
            <div style={{ fontSize:10, color:c.sub }}>5 verified sellers nearby</div>
          </div>
        </div>
        <button style={{ padding:"8px 16px", borderRadius:10, background:`linear-gradient(135deg,${c.p},#9B8FFF)`, border:"none", color:"#FFF", fontSize:12, fontWeight:700, cursor:"pointer" }}>Explore</button>
      </div>
    </div>
  );
}
