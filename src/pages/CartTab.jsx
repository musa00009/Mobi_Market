import { ShoppingCart, Trash2 } from "lucide-react";
import { BRAND_META } from "../constants/brands";
import { PhoneMock } from "../assets/icons";

export default function CartTab({ c, cart, setCart, setDetail, products = [] }) {
  const items = cart.map(id => products.find(p => p.id === id)).filter(Boolean);
  const total = items.reduce((sum, p) => sum + Number(p.price || 0), 0);
  const removeCart = id => setCart(prev => prev.filter(i => i !== id));

  return (
    <div style={{ padding:"24px 0" }}>
      <div style={{ marginBottom:20 }}>
        <div style={{ fontSize:22, fontWeight:900, color:c.text, letterSpacing:-0.8 }}>Shopping Cart</div>
        <div style={{ fontSize:13, color:c.sub, marginTop:3 }}>{items.length} items in cart</div>
      </div>

      {items.length === 0 ? (
        <div style={{ textAlign:"center", padding:"70px 0" }}>
          <ShoppingCart size={64} color={c.muted} strokeWidth={1}/>
          <div style={{ color:c.sub, marginTop:14, fontSize:15, fontWeight:600 }}>Your cart is empty</div>
          <div style={{ color:c.muted, fontSize:13, marginTop:5 }}>Add some phones to get started</div>
        </div>
      ) : (
        <div>
          <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:28 }}>
            {items.map(phone => {
              const bm = BRAND_META[phone.brand] || { color: c.p };
              return (
                <div key={phone.id} style={{ display:"flex", gap:14, alignItems:"center", background:c.card, borderRadius:20, padding:14, border:`1px solid ${c.cardB}` }}>
                  <div onClick={() => setDetail(phone.id)} style={{ width:80, height:80, borderRadius:18, background:`${bm.color}12`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, cursor:"pointer", overflow:"hidden" }}>
                    {phone.image_url
                      ? <img src={phone.image_url} alt={phone.name} style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
                      : <PhoneMock brandColor={bm.color} accent="#FFF" label={`c${phone.id}`}/>
                    }
                  </div>
                  <div style={{ flex:1, cursor:"pointer" }} onClick={() => setDetail(phone.id)}>
                    <div style={{ fontSize:15, fontWeight:700, color:c.text }}>{phone.name}</div>
                    <div style={{ fontSize:12, color:c.sub, marginTop:2 }}>{phone.condition_s || phone.condition} · {phone.city}</div>
                    <div style={{ fontSize:16, fontWeight:900, color:c.p, marginTop:6 }}>{phone.price_f || phone.priceF}</div>
                  </div>
                  <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                    <button onClick={() => setDetail(phone.id)} style={{ width:40, height:40, borderRadius:12, border:"none", background:c.p, color:"#FFF", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:12 }}>Buy</button>
                    <button onClick={() => removeCart(phone.id)} style={{ width:40, height:40, borderRadius:12, border:"none", background:`${c.r}18`, color:c.r, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}><Trash2 size={17}/></button>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ background:c.card, borderRadius:20, padding:20, border:`1px solid ${c.cardB}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16, paddingBottom:16, borderBottom:`1px solid ${c.cardB}` }}>
              <div style={{ fontSize:16, fontWeight:700, color:c.text }}>Subtotal</div>
              <div style={{ fontSize:18, fontWeight:900, color:c.p }}>PKR {total.toLocaleString("en-PK")}</div>
            </div>
            <button style={{ width:"100%", padding:16, borderRadius:14, background:`linear-gradient(135deg,${c.p},#9B8FFF)`, border:"none", color:"#FFF", fontSize:15, fontWeight:800, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:10, boxShadow:`0 8px 24px ${c.p}44` }}>
              <ShoppingCart size={18}/> Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
