import { Search } from "lucide-react";
import PhoneCard from "../components/ui/PhoneCard";

export default function ProductsTab({ c, filtered, wishlist, toggleWish, setDetail, addCart, currentPage, setCurrentPage, search, setSearch }) {
  const totalPages = Math.ceil(filtered.length / 15);

  return (
    <div className="fade-up">
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 26, fontWeight: 900, color: c.text, letterSpacing: -0.8, marginBottom: 6 }}>
          📱 All Products
        </div>
        <div style={{ fontSize: 13, color: c.sub }}>
          {filtered.length} phone{filtered.length !== 1 ? "s" : ""} available
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 0" }}>
          <Search size={64} color={c.muted} strokeWidth={1}/>
          <div style={{ color: c.sub, marginTop: 16, fontSize: 16, fontWeight: 700 }}>No phones found</div>
          <button
            onClick={() => setSearch("")}
            style={{ marginTop: 20, padding: "12px 28px", borderRadius: 14, background: c.p, border: "none", color: "#FFF", cursor: "pointer", fontWeight: 800, fontSize: 14 }}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 18 }}>
            {filtered.slice((currentPage - 1) * 15, currentPage * 15).map(phone => (
              <PhoneCard key={phone.id} phone={phone} c={c} wishlist={wishlist} toggleWish={toggleWish} setDetail={setDetail} addCart={addCart}/>
            ))}
          </div>

          {totalPages > 1 && (
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                style={{ padding: "10px 20px", borderRadius: 12, background: currentPage === 1 ? c.input : c.p, border: `1px solid ${c.cardB}`, color: currentPage === 1 ? c.sub : "#FFF", cursor: currentPage === 1 ? "not-allowed" : "pointer", fontWeight: 700, fontSize: 13, opacity: currentPage === 1 ? 0.5 : 1 }}
              >← Previous</button>

              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    style={{ width: 36, height: 36, borderRadius: 10, background: currentPage === i + 1 ? c.p : c.card, border: `1px solid ${c.cardB}`, color: currentPage === i + 1 ? "#FFF" : c.text, cursor: "pointer", fontWeight: currentPage === i + 1 ? 800 : 600, fontSize: 13, transition: "all 0.15s" }}
                  >{i + 1}</button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                style={{ padding: "10px 20px", borderRadius: 12, background: currentPage === totalPages ? c.input : c.p, border: `1px solid ${c.cardB}`, color: currentPage === totalPages ? c.sub : "#FFF", cursor: currentPage === totalPages ? "not-allowed" : "pointer", fontWeight: 700, fontSize: 13, opacity: currentPage === totalPages ? 0.5 : 1 }}
              >Next →</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
