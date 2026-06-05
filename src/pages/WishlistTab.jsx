import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { BRAND_META } from "../constants/brands";
import { PhoneMock } from "../assets/icons";

export default function WishlistTab({ c, wishlist, toggleWish, setDetail, products }) {
  // Use API products if available, otherwise empty
  const items = (products || []).filter(p => wishlist.includes(p.id));

  return (
    <div style={{ padding:"24px 0" }}>
      <div style={{ marginBottom:20 }}>
        <div style={{ fontSize:22, fontWeight:900, color:c.text, letterSpacing:-0.8 }}>Wishlist</div>
        <div style={{ fontSize:13, color:c.sub, marginTop:3 }}>{items.length} saved phones</div>
      </div>

      {items.length === 0 ? (
        <div style={{ textAlign:"center", padding:"70px 0" }}>
          <Heart size={64} color={c.muted} strokeWidth={1}/>
          <div style={{ color:c.sub, marginTop:14, fontSize:15, fontWeight:600 }}>Nothing saved yet</div>
          <div style={{ color:c.muted, fontSize:13, marginTop:5 }}>Tap ❤ on any phone to save it here</div>
        </div>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:14 }}>
          {items.map(phone => {
            const bm = BRAND_META[phone.brand] || { color: c.p };
            const priceF    = phone.priceF    || phone.price_f   || "";
            const condition = phone.condition || phone.condition_s || "";
            return (
              <div key={phone.id} style={{ display:"flex", gap:14, alignItems:"center", background:c.card, borderRadius:20, padding:14, border:`1px solid ${c.cardB}` }}>
                {/* Thumbnail */}
                <div onClick={() => setDetail(phone.id)} style={{ width:66, height:66, borderRadius:18, background:`${bm.color}12`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, cursor:"pointer", overflow:"hidden" }}>
                  {phone.image_url
                    ? <img src={phone.image_url} alt={phone.name} style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
                    : <PhoneMock brandColor={bm.color} accent="#FFF" label={`w${phone.id}`}/>
                  }
                </div>
                <div style={{ flex:1, cursor:"pointer" }} onClick={() => setDetail(phone.id)}>
                  <div style={{ fontSize:14, fontWeight:700, color:c.text }}>{phone.name}</div>
                  <div style={{ fontSize:11, color:c.sub, marginTop:2 }}>{condition} · {phone.city}</div>
                  <div style={{ fontSize:16, fontWeight:900, color:c.p, marginTop:5 }}>{priceF}</div>
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                  <button onClick={() => setDetail(phone.id)} style={{ width:38, height:38, borderRadius:12, border:"none", background:`${c.p}18`, color:c.p, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <ShoppingCart size={17}/>
                  </button>
                  <button onClick={() => toggleWish(phone.id)} style={{ width:38, height:38, borderRadius:12, border:"none", background:`${c.r}18`, color:c.r, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <Trash2 size={16}/>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
