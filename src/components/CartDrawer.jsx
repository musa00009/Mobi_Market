import { X, ShoppingCart, Trash2 } from "lucide-react";
import { BRAND_META } from "../constants/brands";
import { PhoneMock } from "../assets/icons";

export default function CartDrawer({ c, cart, setCart, setCartOpen, setDetail, products = [] }) {
  const items = cart.map(id => products.find(p => p.id === id)).filter(Boolean);
  const total = items.reduce((sum, p) => sum + Number(p.price || 0), 0);
  const removeCart = id => setCart(prev => prev.filter(i => i !== id));

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={() => setCartOpen(false)}
        style={{ position:"fixed", top:28, left:0, right:0, bottom:0, background:"rgba(0,0,0,0.55)", zIndex:200, backdropFilter:"blur(6px)" }}
      />

      {/* Drawer panel */}
      <div style={{ position:"fixed", top:28, right:0, bottom:0, width:440, background:c.card, zIndex:201, display:"flex", flexDirection:"column", boxShadow:"-24px 0 80px rgba(0,0,0,0.35)", animation:"slideInRight 0.28s cubic-bezier(0.4,0,0.2,1)" }}>

        {/* Header */}
        <div style={{ padding:"22px 24px 18px", borderBottom:`1px solid ${c.cardB}`, display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
          <div>
            <div style={{ fontSize:20, fontWeight:900, color:c.text, letterSpacing:-0.5 }}>Shopping Cart</div>
            <div style={{ fontSize:13, color:c.sub, marginTop:3 }}>{items.length} {items.length === 1 ? "item" : "items"}</div>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            style={{ width:38, height:38, borderRadius:12, background:c.input, border:`1px solid ${c.cardB}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.background = c.p; e.currentTarget.style.borderColor = c.p; }}
            onMouseLeave={e => { e.currentTarget.style.background = c.input; e.currentTarget.style.borderColor = c.cardB; }}
          >
            <X size={18} color={c.text}/>
          </button>
        </div>

        {/* Items */}
        <div style={{ flex:1, overflowY:"auto", padding:"16px 24px", display:"flex", flexDirection:"column", gap:12 }}>
          {items.length === 0 ? (
            <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:14, padding:"80px 0" }}>
              <div style={{ width:80, height:80, borderRadius:24, background:`${c.p}15`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <ShoppingCart size={40} color={c.p} strokeWidth={1.5}/>
              </div>
              <div style={{ color:c.text, fontSize:16, fontWeight:700 }}>Your cart is empty</div>
              <div style={{ color:c.sub, fontSize:13, textAlign:"center" }}>Add some phones to get started</div>
              <button onClick={() => setCartOpen(false)} style={{ padding:"12px 24px", borderRadius:12, background:`linear-gradient(135deg,${c.p},#9B8FFF)`, border:"none", color:"#FFF", fontWeight:700, cursor:"pointer", fontSize:14, marginTop:6 }}>Continue Shopping</button>
            </div>
          ) : (
            items.map(phone => {
              const bm = BRAND_META[phone.brand] || { color: c.p };
              return (
                <div key={phone.id} style={{ display:"flex", gap:12, alignItems:"center", background:c.bg2 || c.input, borderRadius:18, padding:14, border:`1px solid ${c.cardB}`, transition:"all 0.2s" }}>
                  <div
                    onClick={() => { setDetail(phone.id); setCartOpen(false); }}
                    style={{ width:68, height:68, borderRadius:16, background:`${bm.color}12`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, cursor:"pointer", overflow:"hidden" }}
                  >
                    {phone.image_url
                      ? <img src={phone.image_url} alt={phone.name} style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
                      : <div style={{ transform:"scale(1.55)" }}>
                          <PhoneMock brandColor={bm.color} accent="#FFF" label={`dr${phone.id}`}/>
                        </div>
                    }
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:14, fontWeight:700, color:c.text, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{phone.name}</div>
                    <div style={{ fontSize:11, color:c.sub, marginTop:2 }}>{phone.condition_s || phone.condition} · {phone.city}</div>
                    <div style={{ fontSize:16, fontWeight:900, color:c.p, marginTop:5 }}>{phone.price_f || phone.priceF}</div>
                  </div>
                  <button
                    onClick={() => removeCart(phone.id)}
                    style={{ width:34, height:34, borderRadius:10, border:"none", background:`${c.r}18`, color:c.r, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, transition:"all 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = c.r; e.currentTarget.style.color = "#FFF"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = `${c.r}18`; e.currentTarget.style.color = c.r; }}
                  >
                    <Trash2 size={15}/>
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding:"20px 24px", borderTop:`1px solid ${c.cardB}`, background:c.card, flexShrink:0 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
              <div style={{ fontSize:13, color:c.sub, fontWeight:600 }}>Subtotal ({items.length} items)</div>
              <div style={{ fontSize:22, fontWeight:900, color:c.p }}>PKR {total.toLocaleString("en-PK")}</div>
            </div>
            <div style={{ fontSize:11, color:c.muted, marginBottom:16 }}>Shipping & taxes calculated at checkout</div>
            <button style={{ width:"100%", padding:16, borderRadius:14, background:`linear-gradient(135deg,${c.p},#9B8FFF)`, border:"none", color:"#FFF", fontSize:15, fontWeight:800, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:10, boxShadow:`0 8px 28px ${c.p}55`, marginBottom:10 }}>
              <ShoppingCart size={18}/> Proceed to Checkout
            </button>
            <button onClick={() => setCartOpen(false)} style={{ width:"100%", padding:13, borderRadius:14, background:"transparent", border:`1px solid ${c.cardB}`, color:c.sub, fontSize:14, fontWeight:600, cursor:"pointer", transition:"all 0.2s" }}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
