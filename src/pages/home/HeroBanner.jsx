import { TrendingUp } from "lucide-react";
import { HERO } from "../../constants/phones";
import { BRAND_META } from "../../constants/brands";
import { PhoneMock } from "../../assets/icons";

export default function HeroBanner({ c, hero, heroIdx, setHeroIdx, setDetail }) {
  // Guard: while products are loading, hero.phone may be undefined
  if (!hero || !hero.phone) return null;

  // Support both old field names (priceF / condition) and new DB names (price_f / condition_s)
  const phone = {
    ...hero.phone,
    priceF:    hero.phone.priceF    || hero.phone.price_f  || "",
    condition: hero.phone.condition || hero.phone.condition_s || "",
  };

  const bm = BRAND_META[phone.brand] || { color: c.p };

  return (
    <div style={{ borderRadius:32, overflow:"hidden", marginBottom:36 }}>
      <div style={{ padding:"40px 44px 32px", background:hero.grad, minHeight:260, position:"relative", display:"flex", alignItems:"center" }}>
        <div style={{ position:"absolute", right:48, top:"50%", transform:"translateY(-50%)", opacity:0.9 }}>
          <div style={{ transform:"scale(1.6)", transformOrigin:"center" }}>
            <PhoneMock brandColor={bm.color} accent="#FFF" label={`h${heroIdx}`}/>
          </div>
        </div>
        <div style={{ maxWidth:520 }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:6, padding:"6px 14px", borderRadius:22, background:`${hero.accent}32`, border:`1px solid ${hero.accent}60`, marginBottom:14 }}>
            <TrendingUp size={12} color={hero.accent}/>
            <span style={{ fontSize:12, fontWeight:900, color:hero.accent, letterSpacing:2 }}>{phone.tag || "FEATURED"}</span>
          </div>
          <div style={{ fontSize:32, fontWeight:900, color:"#FFF", lineHeight:1.2 }}>{phone.name}</div>
          <div style={{ fontSize:28, fontWeight:900, color:hero.accent, marginTop:10 }}>{phone.priceF}</div>
          <div style={{ fontSize:14, color:"rgba(255,255,255,0.6)", marginTop:5 }}>{phone.condition} · {phone.city}</div>
          <div style={{ display:"flex", gap:12, marginTop:24 }}>
            <button onClick={() => setDetail(phone.id)} style={{ padding:"13px 28px", borderRadius:14, background:hero.accent, border:"none", color:"#FFF", fontWeight:800, cursor:"pointer", fontSize:15 }}>View Details</button>
            <button style={{ padding:"13px 28px", borderRadius:14, background:"rgba(255,255,255,0.12)", border:"1px solid rgba(255,255,255,0.2)", color:"#FFF", fontWeight:800, cursor:"pointer", fontSize:15 }}>Sell Now</button>
          </div>
        </div>
        {/* Dots */}
        <div style={{ position:"absolute", bottom:20, left:"50%", transform:"translateX(-50%)", display:"flex", gap:8 }}>
          {[0,1,2].map((i) => (
            <div key={i} onClick={() => setHeroIdx(i)} style={{ width:i === heroIdx ? 24 : 8, height:8, borderRadius:4, background:i === heroIdx ? hero.accent : "rgba(255,255,255,0.3)", cursor:"pointer", transition:"all 0.3s" }}/>
          ))}
        </div>
      </div>
    </div>
  );
}
