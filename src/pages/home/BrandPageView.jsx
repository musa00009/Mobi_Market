import { ArrowLeft, Search } from "lucide-react";
import { BRAND_META } from "../../constants/brands";
import PhoneCard from "../../components/ui/PhoneCard";

export default function BrandPageView({ c, brandPage, setBrandPage, wishlist, toggleWish, setDetail, addCart, products }) {
  const brandPhones = (products || []).filter(p => p.brand === brandPage);
  const bm = BRAND_META[brandPage] || { color: c.p };

  return (
    <div className="fade-up">
      <div style={{ marginBottom:32 }}>
        <button onClick={() => setBrandPage(null)} style={{ width:40, height:40, borderRadius:13, background:c.input, border:`1px solid ${c.cardB}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:20 }}>
          <ArrowLeft size={18} color={c.text}/>
        </button>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
          <div style={{ width:56, height:56, borderRadius:16, background:bm.color, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            {brandPage === "Apple" ? (
              <svg viewBox="0 0 20 24" width={28} height={28}>
                <path d="M15.6 16.3c-.7 1-1.4 2-2.5 2s-1.4-.6-2.7-.6c-1.2 0-1.6.6-2.7.6-1 0-1.8-1.1-2.5-2.1C3.4 14.2 2.4 10.2 4 7.6c.7-1.2 2-2 3.4-2 1 0 2 .7 2.7.7.6 0 1.8-.9 3.1-.7.5 0 2 .2 2.9 1.6-.1.1-1.7 1-1.7 3.1 0 2.4 2.1 3.2 2.2 3.3 0 .1-.3 1.2-1 2.7zM10.9 3c.6-.7 1.5-1.2 2.4-1.2.1.9-.2 1.9-.8 2.5-.6.7-1.5 1.2-2.4 1.1-.1-.9.3-1.8.8-2.4z" fill="#FFF"/>
              </svg>
            ) : brandPage === "Google" ? (
              <svg viewBox="0 0 24 24" width={28} height={28}>
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
            ) : (
              <span style={{ fontSize:22, fontWeight:900, color:"#FFF" }}>{brandPage.substring(0, 2).toUpperCase()}</span>
            )}
          </div>
          <div>
            <div style={{ fontSize:24, fontWeight:900, color:c.text, letterSpacing:-0.8 }}>{brandPage}</div>
            <div style={{ fontSize:13, color:c.sub }}>{brandPhones.length} phones available</div>
          </div>
        </div>
      </div>

      {brandPhones.length === 0 ? (
        <div style={{ textAlign:"center", padding:"80px 0" }}>
          <Search size={64} color={c.muted} strokeWidth={1}/>
          <div style={{ color:c.sub, marginTop:16, fontSize:16, fontWeight:700 }}>No phones found</div>
        </div>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))", gap:18 }}>
          {brandPhones.map(phone => (
            <PhoneCard key={phone.id} phone={phone} c={c} wishlist={wishlist} toggleWish={toggleWish} setDetail={setDetail} addCart={addCart}/>
          ))}
        </div>
      )}
    </div>
  );
}
