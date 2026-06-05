import { ChevronRight, Search } from "lucide-react";
import PhoneCard from "../../components/ui/PhoneCard";

export default function PopularPhones({ c, filtered, wishlist, toggleWish, setDetail, addCart, handleTabChange, search, setSearch }) {
  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div style={{ fontSize:18, fontWeight:900, color:c.text, letterSpacing:-0.5 }}>
          {search ? `Results (${filtered.length})` : "🔥 Popular Phones"}
        </div>
        {filtered.length > 6 && (
          <div onClick={() => handleTabChange("products")} style={{ fontSize:13, color:c.p, cursor:"pointer", fontWeight:700, display:"flex", alignItems:"center", gap:4 }}>
            View All <ChevronRight size={16}/>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign:"center", padding:"80px 0" }}>
          <Search size={64} color={c.muted} strokeWidth={1}/>
          <div style={{ color:c.sub, marginTop:16, fontSize:16, fontWeight:700 }}>No phones found</div>
          <button onClick={() => setSearch("")} style={{ marginTop:20, padding:"12px 28px", borderRadius:14, background:c.p, border:"none", color:"#FFF", cursor:"pointer", fontWeight:800, fontSize:14 }}>Clear Filters</button>
        </div>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))", gap:18 }}>
          {filtered.slice(0, 6).map(phone => (
            <PhoneCard key={phone.id} phone={phone} c={c} wishlist={wishlist} toggleWish={toggleWish} setDetail={setDetail} addCart={addCart}/>
          ))}
        </div>
      )}
    </div>
  );
}
