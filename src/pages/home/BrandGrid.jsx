import { useEffect, useRef } from "react";
import { ChevronRight } from "lucide-react";
import { BRANDS } from "../../constants/brands";
import BrandBadge from "../../components/ui/BrandBadge";

export default function BrandGrid({ c, setBrandPage, handleTabChange }) {
  const brandRef = useRef(null);
  const animRef  = useRef(null);
  const posRef   = useRef(0);

  useEffect(() => {
    const el = brandRef.current;
    if (!el) return;
    const step = () => {
      posRef.current += 0.55;
      if (posRef.current >= el.scrollWidth / 2) posRef.current = 0;
      el.scrollLeft = posRef.current;
      animRef.current = requestAnimationFrame(step);
    };
    animRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <div style={{ marginBottom:36 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
        <div style={{ fontSize:17, fontWeight:900, color:c.text, letterSpacing:-0.5 }}>Browse by Brand</div>
        <div onClick={() => handleTabChange("brands")} style={{ fontSize:13, color:c.p, cursor:"pointer", fontWeight:700, display:"flex", alignItems:"center", gap:4 }}>
          View All <ChevronRight size={16}/>
        </div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(8, 1fr)", gap:6 }}>
        {BRANDS.slice(0, 8).map((brand, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "center" }}>
            <div onClick={() => setBrandPage(brand)} style={{ cursor:"pointer" }}>
              <BrandBadge brand={brand} active={false} c={c} size={72}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
