import { Heart, Shield, Star } from "lucide-react";
import { BRAND_META } from "../../constants/brands";
import { PhoneMock } from "../../assets/icons";

export default function PhoneCard({ phone, c, wishlist, toggleWish, setDetail, addCart }) {
  const bm = BRAND_META[phone.brand] || { color: c.p };
  // Support both old field names and DB field names
  const priceF    = phone.priceF    || phone.price_f   || "";
  const condition = phone.condition || phone.condition_s || "";

  return (
    <div
      key={phone.id}
      onClick={() => setDetail(phone.id)}
      style={{ display:"flex", flexDirection:"column", gap:14, background:c.card, borderRadius:24, padding:"18px", border:`1px solid ${c.cardB}`, cursor:"pointer", transition:"transform 0.15s,box-shadow 0.15s", minHeight:280 }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 32px ${c.p}22`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
    >
      {/* Image area — real photo if available, else illustrated mock */}
      <div style={{ width:"100%", height:160, borderRadius:20, background:`${bm.color}12`, display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden", position:"relative" }}>
        {phone.image_url
          ? <img
              src={phone.image_url}
              alt={phone.name}
              crossOrigin="anonymous"
              style={{ width:"100%", height:"100%", objectFit:"contain" }}
              onLoad={e => {
                try {
                  const img = e.target;
                  const canvas = document.createElement("canvas");
                  canvas.width = 1;
                  canvas.height = 1;
                  const ctx = canvas.getContext("2d");
                  ctx.drawImage(img, 0, 0, 1, 1, 0, 0, 1, 1);
                  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
                  if (a > 10) {
                    img.parentElement.style.backgroundColor = `rgba(${r}, ${g}, ${b}, ${a / 255})`;
                  }
                } catch (err) {
                  // Keep default
                }
              }}
              onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
            />
          : null
        }
        {/* Fallback mock — always rendered, hidden when real image loads */}
        <div
          style={{
            display: phone.image_url ? "none" : "flex",
            alignItems:"center", justifyContent:"center",
            width:"100%", height:"100%",
            transform:"scale(2.2)", transformOrigin:"center"
          }}
        >
          <PhoneMock brandColor={bm.color} accent="#FFF" label={phone.id + ""}/>
        </div>
      </div>

      <div style={{ flex:1, display:"flex", flexDirection:"column", gap:8 }}>
        {(phone.tag || phone.verified) && (
          <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
            {phone.tag && <div style={{ padding:"3px 10px", borderRadius:8, background:`${bm.color}22`, color:bm.color, fontSize:10, fontWeight:800 }}>{phone.tag}</div>}
            {phone.verified && <div style={{ padding:"3px 10px", borderRadius:8, background:`${c.g}15`, color:c.g, fontSize:10, fontWeight:700, display:"flex", alignItems:"center", gap:3 }}><Shield size={10}/>Verified</div>}
          </div>
        )}
        <div>
          <div style={{ fontSize:15, fontWeight:800, color:c.text, lineHeight:1.3 }}>{phone.name}</div>
          <div style={{ fontSize:12, color:c.sub, marginTop:3 }}>{condition} · {phone.city}</div>
        </div>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:"auto", paddingTop:8, borderTop:`1px solid ${c.cardB}` }}>
          <span style={{ fontSize:16, fontWeight:900, color:c.p }}>{priceF}</span>
          <span style={{ display:"flex", alignItems:"center", gap:4 }}>
            <Star size={13} fill={c.y} color={c.y}/>
            <span style={{ fontSize:13, color:c.text, fontWeight:700 }}>{phone.rating}</span>
          </span>
        </div>
      </div>

      <div style={{ display:"flex", gap:8 }}>
        <button
          onClick={e => { e.stopPropagation(); setDetail(phone.id); }}
          style={{ flex:1, padding:12, borderRadius:14, border:"none", background:c.p, color:"#FFF", cursor:"pointer", fontWeight:700, fontSize:13, transition:"all 0.2s" }}
        >Buy Now</button>
        <button
          onClick={e => { e.stopPropagation(); addCart(phone.id); }}
          style={{ flex:1, padding:12, borderRadius:14, border:`1.5px solid ${c.p}`, background:`${c.p}15`, color:c.p, cursor:"pointer", fontWeight:700, fontSize:13, transition:"all 0.2s" }}
        >Add to Cart</button>
        <button
          onClick={e => { e.stopPropagation(); toggleWish(phone.id); }}
          style={{ width:44, height:44, padding:0, borderRadius:10, border:`1.5px solid ${wishlist.includes(phone.id) ? c.r : c.cardB}`, background:wishlist.includes(phone.id) ? `${c.r}15` : c.input, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", flexShrink:0, transition:"all 0.2s" }}
        >
          <Heart size={18} color={wishlist.includes(phone.id) ? c.r : c.sub} fill={wishlist.includes(phone.id) ? c.r : "none"}/>
        </button>
      </div>
    </div>
  );
}
