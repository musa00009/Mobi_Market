import { Search, SlidersHorizontal, X } from "lucide-react";
import HeroBanner from "./HeroBanner";
import BrandGrid from "./BrandGrid";
import BrandPageView from "./BrandPageView";
import PopularPhones from "./PopularPhones";
import MapWidget from "../../components/ui/MapWidget";

export default function HomeTab({ c, dark, hero, heroIdx, setHeroIdx, activeBrand, setBrand, search, setSearch, filtered, wishlist, toggleWish, setDetail, cart, addCart, currentPage, setCurrentPage, brandPage, setBrandPage, handleTabChange, products }) {

  if (brandPage) {
    return <BrandPageView c={c} brandPage={brandPage} setBrandPage={setBrandPage} wishlist={wishlist} toggleWish={toggleWish} setDetail={setDetail} addCart={addCart} products={products}/>;
  }

  return (
    <div className="fade-up">
      {/* Search bar */}
      <div style={{ display:"flex", gap:12, marginBottom:32 }}>
        <div style={{ flex:1, display:"flex", alignItems:"center", gap:10, background:c.input, borderRadius:18, padding:"15px 20px", border:`1.5px solid ${search ? c.p : c.cardB}`, transition:"border 0.2s" }}>
          <Search size={18} color={c.sub}/>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search phones, brands, cities..."
            style={{ flex:1, border:"none", background:"transparent", color:c.text, fontSize:15, fontFamily:"inherit", outline:"none" }}/>
          {search && <X size={16} color={c.sub} style={{ cursor:"pointer" }} onClick={() => setSearch("")}/>}
        </div>
        <button style={{ width:56, height:56, borderRadius:18, background:`linear-gradient(135deg,${c.p},#9B8FFF)`, border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:`0 4px 14px ${c.p}44` }}>
          <SlidersHorizontal size={22} color="#FFF"/>
        </button>
      </div>

      {/* Hero Banner */}
      <HeroBanner c={c} hero={hero} heroIdx={heroIdx} setHeroIdx={setHeroIdx} setDetail={setDetail}/>

      {/* Brand Grid */}
      <BrandGrid c={c} setBrandPage={setBrandPage} handleTabChange={handleTabChange}/>

      {/* Phone listings + Map */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr", gap:28, alignItems:"start" }}>
        <PopularPhones
          c={c}
          filtered={filtered}
          wishlist={wishlist}
          toggleWish={toggleWish}
          setDetail={setDetail}
          addCart={addCart}
          handleTabChange={handleTabChange}
          search={search}
          setSearch={setSearch}
        />

        <div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
            <div style={{ fontSize:17, fontWeight:900, color:c.text, letterSpacing:-0.5 }}>📍 Nearby Sellers</div>
            <div style={{ fontSize:13, color:c.p, cursor:"pointer", fontWeight:700, display:"flex", alignItems:"center", gap:3 }}>Full Map</div>
          </div>
          <MapWidget c={c} dark={dark}/>
        </div>
      </div>
    </div>
  );
}
