import { ArrowLeft, Search } from "lucide-react";
import PhoneCard from "../../components/ui/PhoneCard";

export default function AllPhonesView({ c, filtered, wishlist, toggleWish, setDetail, addCart, currentPage, setCurrentPage, setShowAllPhones, setSearch }) {
  const totalPages = Math.ceil(filtered.length / 10);

  return (
    <div className="fade-up">
      <div style={{ marginBottom:20 }}>
        <button onClick={() => { setShowAllPhones(false); setCurrentPage(1); }} style={{ width:40, height:40, borderRadius:13, background:c.input, border:`1px solid ${c.cardB}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:20 }}>
          <ArrowLeft size={18} color={c.text}/>
        </button>
        <div style={{ fontSize:24, fontWeight:900, color:c.text, letterSpacing:-0.8, marginBottom:10 }}>All Phones</div>
        <div style={{ fontSize:13, color:c.sub }}>Browse all {filtered.length} available phones</div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign:"center", padding:"80px 0" }}>
          <Search size={64} color={c.muted} strokeWidth={1}/>
          <div style={{ color:c.sub, marginTop:16, fontSize:16, fontWeight:700 }}>No phones found</div>
          <button onClick={() => setSearch("")} style={{ marginTop:20, padding:"12px 28px", borderRadius:14, background:c.p, border:"none", color:"#FFF", cursor:"pointer", fontWeight:800, fontSize:14 }}>Clear Filters</button>
        </div>
      ) : (
        <div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))", gap:18 }}>
            {filtered.slice((currentPage - 1) * 10, currentPage * 10).map(phone => (
              <PhoneCard key={phone.id} phone={phone} c={c} wishlist={wishlist} toggleWish={toggleWish} setDetail={setDetail} addCart={addCart}/>
            ))}
          </div>

          {filtered.length > 10 && (
            <div style={{ display:"flex", justifyContent:"center", alignItems:"center", gap:12, marginTop:28, flexWrap:"wrap" }}>
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                style={{ padding:"10px 16px", borderRadius:12, background:currentPage === 1 ? c.muted : c.p, border:"none", color:"#FFF", cursor:currentPage === 1 ? "not-allowed" : "pointer", fontWeight:700, fontSize:13, opacity:currentPage === 1 ? 0.5 : 1 }}
              >← Previous</button>

              <div style={{ display:"flex", gap:8, alignItems:"center", flexWrap:"wrap" }}>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    style={{ width:36, height:36, borderRadius:10, background:currentPage === i + 1 ? c.p : c.card, border:`1px solid ${c.cardB}`, color:currentPage === i + 1 ? "#FFF" : c.text, cursor:"pointer", fontWeight:currentPage === i + 1 ? 800 : 600, fontSize:13 }}
                  >{i + 1}</button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                style={{ padding:"10px 16px", borderRadius:12, background:currentPage === totalPages ? c.muted : c.p, border:"none", color:"#FFF", cursor:currentPage === totalPages ? "not-allowed" : "pointer", fontWeight:700, fontSize:13, opacity:currentPage === totalPages ? 0.5 : 1 }}
              >Next →</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
