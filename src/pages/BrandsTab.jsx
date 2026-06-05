import { BRANDS } from "../constants/brands";
import BrandBadge from "../components/ui/BrandBadge";
import BrandPageView from "./home/BrandPageView";

export default function BrandsTab({ c, navigateToBrand, brandPage, setBrandPage, wishlist, toggleWish, setDetail, addCart, products }) {
  if (brandPage) {
    return <BrandPageView c={c} brandPage={brandPage} setBrandPage={setBrandPage} wishlist={wishlist} toggleWish={toggleWish} setDetail={setDetail} addCart={addCart} products={products}/>;
  }

  return (
    <div className="fade-up">
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 26, fontWeight: 900, color: c.text, letterSpacing: -0.8, marginBottom: 6 }}>
          🏷️ All Brands
        </div>
        <div style={{ fontSize: 13, color: c.sub }}>
          Browse all {BRANDS.length} available brands
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))", gap: 18 }}>
        {BRANDS.map((brand, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "center" }}>
            <div onClick={() => navigateToBrand(brand)} style={{ cursor: "pointer" }}>
              <BrandBadge brand={brand} active={false} c={c} size={100} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
