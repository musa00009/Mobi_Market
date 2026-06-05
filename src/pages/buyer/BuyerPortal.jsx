import { useState, useEffect } from "react";
import { ArrowLeft, Heart, ShoppingCart, Star, MessageCircle, User, X } from "lucide-react";
import * as api from "../../api";

// Data & Theme
import { HERO }              from "../../constants/phones";
import { BRAND_META }        from "../../constants/brands";
import { PhoneMock }         from "../../assets/icons";

// Custom hook
import { useScrollToTop }    from "../../hooks/useScrollToTop";

// Layout components
import BuyerNavbar                from "../../components/buyer/BuyerNavbar";
import BuyerSidebar               from "../../components/buyer/BuyerSidebar";
import CartDrawer            from "../../components/CartDrawer";

// Main app tabs
import HomeTab               from "../home/HomeTab";
import ProductsTab           from "../ProductsTab";
import BrandsTab             from "../BrandsTab";
import ChatTab               from "../ChatTab";
import WishlistTab           from "../WishlistTab";
import CartTab               from "../CartTab";
import ProfileTab            from "../ProfileTab";

export default function BuyerPortal({ c, dark, setDark, userMode, setMode, setScreen, globalStyles, currentUser, products, setProducts, chats, setChats, activeChat, setActiveChat, wishlist, toggleWish }) {
  // ── Navigation state ─────────────────────
  const [tab, setTab]         = useState("home");
  const [detail, setDetail]   = useState(null);
  const [zoomedImage, setZoomedImage] = useState(null);

  // ── Home sub-view state ──────────────────
  const [brandPage, setBrandPage]         = useState(null);
  const [heroIdx, setHeroIdx]             = useState(0);
  const [search, setSearch]               = useState("");
  const [activeBrand, setBrand]           = useState(null);
  const [currentPage, setCurrentPage]     = useState(1);

  // ── Cart ────────────────────────────
  const [cart, setCart]       = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  // ── Seller profile state ─────────────────
  const [sellerMobiles, setSellerMobiles]   = useState([]);
  const [showAddMobile, setShowAddMobile]   = useState(false);
  const [newMobile, setNewMobile]           = useState({ name:"", brand:"", price:"", condition:"New" });

  /* ── Scroll to top on every navigation ── */
  useScrollToTop([tab, detail, brandPage, currentPage]);

  /* ── Hero auto-rotate ────────────────────*/
  useEffect(() => {
    const t = setInterval(() => setHeroIdx(i => (i + 1) % 3), 4000);
    return () => clearInterval(t);
  }, []);

  /* ── Reset page on filter change ─────────*/
  useEffect(() => {
    setCurrentPage(1);
  }, [search, activeBrand]);

  /* ── Sync body background with theme ─────*/
  useEffect(() => {
    document.body.style.backgroundColor = c.bg;
  }, [c.bg]);

  /* ── Helpers ─────────────────────────────*/
  const handleTabChange = (newTab) => {
    setTab(newTab);
    setDetail(null);
    setBrandPage(null);
  };

  // Navigate to brand page without clearing brandPage
  const navigateToBrand = (brand) => {
    setBrandPage(brand);
    setDetail(null);
  };

  const startChat = async (ph) => {
    if (!currentUser?.email) return;
    const sellerName = ph.seller_name || ph.seller || "Seller";
    const existing = chats.find(ch => ch.contact_name === sellerName && ch.product_name === ph.name);
    if (existing) {
      setActiveChat(existing.id);
    } else {
      try {
        const newChat = await api.createChat({
          user_email: currentUser.email,
          contact_name: sellerName,
          product_name: ph.name,
        });
        setChats(prev => [{ ...newChat, unread: 0 }, ...prev]);
        setActiveChat(newChat.id);
      } catch (err) {
        console.warn("Could not create chat:", err);
      }
    }
    setTab("chat");
    setDetail(null);
  };

  const addCart = id => { setCart(c => c.includes(id) ? c : [...c, id]); setCartOpen(true); };

  const filtered = (products || []).map(p => ({
    ...p, priceF: p.price_f, condition: p.condition_s, seller: p.seller_name, verified: !!p.verified
  })).filter(p => {
    const q = search.toLowerCase();
    return (!activeBrand || p.brand === activeBrand) &&
           (!q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.city.toLowerCase().includes(q));
  });

  const heroPhones = (products || []).slice(0, 3);
  const heroBase = [
    { accent:"#7B6FFF", grad:"linear-gradient(145deg,#1a1040 0%,#0d0820 100%)" },
    { accent:"#00D4FF", grad:"linear-gradient(145deg,#001828 0%,#000e18 100%)" },
    { accent:"#FF4E6A", grad:"linear-gradient(145deg,#280010 0%,#100008 100%)" },
  ];
  const hero = heroBase[heroIdx] ? { ...heroBase[heroIdx], phone: heroPhones[heroIdx] || heroPhones[0] } : HERO[heroIdx];

  return (
    <div style={{ "--sb-thumb": c.muted, minHeight:"100vh", background:c.bg, fontFamily:"'Plus Jakarta Sans',sans-serif", color:c.text, display:"flex", flexDirection:"column" }}>
      <style>{globalStyles}</style>

      {/* ── Promotional / Announcement Banner — seamless marquee ── */}
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        background: "linear-gradient(90deg,#7C5CFC,#A78BFA,#F472B6,#FB923C)",
        backgroundSize: "300% 100%",
        animation: "bannerGradient 6s linear infinite, bannerSlideDown 0.4s cubic-bezier(.22,1,.36,1) both",
        height: 28,
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}>
        <style>{`
          @keyframes bannerGradient {
            0%   { background-position: 0% 50%; }
            50%  { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes bannerSlideDown {
            from { transform: translateY(-100%); opacity: 0; }
            to   { transform: translateY(0);    opacity: 1; }
          }
          @keyframes marqueeScroll {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .promo-marquee-track {
            display: flex;
            align-items: center;
            white-space: nowrap;
            animation: marqueeScroll 30s linear infinite;
            will-change: transform;
          }
          .promo-marquee-track:hover { animation-play-state: paused; }
          .promo-sep { display: inline-block; margin: 0 24px; opacity: 0.5; font-size: 10px; }
        `}</style>

        <div className="promo-marquee-track">
          {[
            "🔥 Upgrade to MobiPremium and get your ads featured at the very top!",
            "⚡ Pakistan's fastest-growing mobile marketplace — buy & sell with confidence.",
            "🌟 Over 50,000 verified listings and counting — find your perfect phone today!",
            "🛡️ Every seller on MobiMarket goes through our rigorous verification process.",
            "🚀 MobiPremium sellers get 5× more views — upgrade and dominate the feed!",
            "💬 Real-time chat with sellers — no middlemen, no hassle, just great deals.",
            "✅ Trusted by buyers across Lahore, Karachi, Islamabad and beyond.",
            "📱 From flagship iPhones to budget Androids — MobiMarket has it all.",
          ].flatMap((msg, i) => [msg, msg]).map((msg, i) => (
            <span key={i} style={{ display: "inline-flex", alignItems: "center" }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#fff", letterSpacing: 0.2 }}>{msg}</span>
              <span className="promo-sep">✦</span>
            </span>
          ))}
        </div>
      </div>


      <BuyerNavbar
        c={c} dark={dark} setDark={setDark}
        cart={cart} cartOpen={cartOpen} setCartOpen={setCartOpen}
        tab={tab} handleTabChange={handleTabChange}
        setMode={setMode} setScreen={setScreen}
      />

      {/* Spacer: banner (28px) + navbar (64px) = 92px */}
      <div style={{ height: 92, flexShrink: 0 }}/>

      <div style={{ display:"flex", flex:1 }}>
        <BuyerSidebar c={c} tab={tab} wishlist={wishlist} chats={chats} handleTabChange={handleTabChange}/>

        {/* Main scrollable content */}
        <div id="main-content" style={{ flex:1, overflow:"auto", width:"100%", marginLeft:232 }}>
          <div style={{ padding:(!detail && tab === "chat") ? "0" : "28px 40px", width:"100%", height:(!detail && tab === "chat") ? "100%" : "auto" }}>

            {/* ── Phone Detail View ── */}
            {detail ? (() => {
              const ph = (products || []).find(p => p.id === detail);
              if (!ph) return null;
              const bm = BRAND_META[ph.brand] || { color:c.p, bg:c.card };
              return (
                <div className="fade-up">
                  <button onClick={() => setDetail(null)} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:24, padding:"10px 16px", borderRadius:13, background:c.input, border:`1px solid ${c.cardB}`, cursor:"pointer", color:c.sub, fontWeight:600, fontSize:14 }}>
                    <ArrowLeft size={16} color={c.sub}/> Back
                  </button>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:40, alignItems:"start" }}>
                    {/* Phone image */}
                    <div style={{ height:380, background:`linear-gradient(160deg,${bm.color}20,${c.bg2})`, borderRadius:28, display:"flex", alignItems:"center", justifyContent:"center", position:"relative", border:`1px solid ${c.cardB}`, overflow:"hidden" }}>
                      <button onClick={() => toggleWish(ph.id)} style={{ position:"absolute", top:16, right:16, width:40, height:40, borderRadius:13, background:`${c.nav}CC`, border:`1px solid ${c.cardB}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", zIndex:2 }}>
                        <Heart size={18} color={wishlist.includes(ph.id) ? c.r : c.sub} fill={wishlist.includes(ph.id) ? c.r : "none"}/>
                      </button>
                      {ph.image_url
                        ? <img
                            src={ph.image_url}
                            alt={ph.name}
                            crossOrigin="anonymous"
                            onClick={() => setZoomedImage(ph.image_url)}
                            style={{ width:"100%", height:"100%", objectFit:"contain", borderRadius:28, cursor:"zoom-in" }}
                            onLoad={e => {
                              try {
                                const img = e.target;
                                const canvas = document.createElement("canvas");
                                canvas.width = 1;
                                canvas.height = 1;
                                const ctx = canvas.getContext("2d");
                                ctx.drawImage(img, 0, 0, 1, 1, 0, 0, 1, 1);
                                const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
                                if (a > 10) {
                                  img.parentElement.style.background = `rgba(${r}, ${g}, ${b}, ${a / 255})`;
                                }
                              } catch (_) {}
                            }}
                          />
                        : <div style={{ transform:"scale(1.6)" }}><PhoneMock brandColor={bm.color} accent={bm.bg || c.card} label={ph.id + "d"}/></div>
                      }
                    </div>

                    {/* Phone details */}
                    <div>
                      {ph.tag && <div style={{ display:"inline-block", padding:"4px 12px", borderRadius:8, background:`${bm.color}22`, color:bm.color, fontSize:11, fontWeight:800, marginBottom:10 }}>{ph.tag}</div>}
                      <div style={{ fontSize:28, fontWeight:900, color:c.text, letterSpacing:-0.8, lineHeight:1.2, marginBottom:6 }}>{ph.name}</div>
                      <div style={{ fontSize:14, color:c.sub, marginBottom:16 }}>{ph.brand} · {ph.condition_s} · {ph.city}</div>
                      <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:20 }}>
                        <div style={{ fontSize:30, fontWeight:900, color:c.p }}>{ph.price_f}</div>
                        <div style={{ display:"flex", alignItems:"center", gap:4, background:c.input, borderRadius:10, padding:"6px 12px" }}>
                          <Star size={14} fill={c.y} color={c.y}/>
                          <span style={{ fontSize:14, color:c.text, fontWeight:700 }}>{ph.rating}</span>
                          <span style={{ fontSize:12, color:c.sub }}>({ph.reviews})</span>
                        </div>
                      </div>
                      <div style={{ display:"flex", gap:10, marginBottom:22, flexWrap:"wrap" }}>
                        {[["Condition", ph.condition_s], ["City", ph.city], ["Verified", ph.verified ? "✅ Yes" : "⚠️ No"]].map(([k, v]) => (
                          <div key={k} style={{ padding:"10px 16px", borderRadius:14, background:c.card, border:`1px solid ${c.cardB}` }}>
                            <div style={{ fontSize:10, color:c.sub, fontWeight:600 }}>{k}</div>
                            <div style={{ fontSize:14, fontWeight:700, color:c.text, marginTop:2 }}>{v}</div>
                          </div>
                        ))}
                      </div>
                      <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:24, padding:16, borderRadius:18, background:c.card, border:`1px solid ${c.cardB}` }}>
                        <div style={{ width:46, height:46, borderRadius:14, background:`linear-gradient(135deg,${c.p},#9B8FFF)`, display:"flex", alignItems:"center", justifyContent:"center" }}><User size={22} color="#FFF"/></div>
                        <div style={{ flex:1 }}>
                          <div style={{ fontSize:15, fontWeight:800, color:c.text }}>{ph.seller}</div>
                          <div style={{ fontSize:12, color:c.sub }}>{ph.verified ? "✅ Verified Seller" : "⚠️ Not Verified"} · {ph.city}</div>
                        </div>
                        {/* Hide chat button when the buyer is the listing owner */}
                        {currentUser?.email !== ph.seller_email && (
                          <button onClick={() => startChat(ph)} style={{ padding:"10px 16px", borderRadius:12, background:`${c.p}18`, border:`1px solid ${c.p}44`, color:c.p, fontSize:13, cursor:"pointer", fontWeight:700, display:"flex", alignItems:"center", gap:6 }}><MessageCircle size={15}/> Chat</button>
                        )}
                      </div>
                      <div style={{ display:"flex", gap:12 }}>
                        <button onClick={() => toggleWish(ph.id)} style={{ width:52, height:52, borderRadius:14, border:`1px solid ${c.cardB}`, background:wishlist.includes(ph.id) ? `${c.r}18` : c.input, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
                          <Heart size={22} color={wishlist.includes(ph.id) ? c.r : c.sub} fill={wishlist.includes(ph.id) ? c.r : "none"}/>
                        </button>
                        <button onClick={() => addCart(ph.id)} style={{ flex:1, padding:16, borderRadius:14, background:`linear-gradient(135deg,${c.p},#9B8FFF)`, border:"none", color:"#FFF", fontSize:15, fontWeight:800, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:10, boxShadow:`0 8px 24px ${c.p}44` }}>
                          <ShoppingCart size={20}/> Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })() : (
              <>
                {tab === "home" && (
                  <HomeTab
                    c={c} dark={dark}
                    hero={hero} heroIdx={heroIdx} setHeroIdx={setHeroIdx}
                    activeBrand={activeBrand} setBrand={setBrand}
                    search={search} setSearch={setSearch}
                    filtered={filtered}
                    wishlist={wishlist} toggleWish={toggleWish}
                    setDetail={setDetail}
                    cart={cart} addCart={addCart}
                    currentPage={currentPage} setCurrentPage={setCurrentPage}
                    brandPage={brandPage} setBrandPage={setBrandPage}
                    handleTabChange={handleTabChange}
                    products={products}
                  />
                )}
                {tab === "products" && (
                  <ProductsTab
                    c={c}
                    filtered={filtered}
                    wishlist={wishlist} toggleWish={toggleWish}
                    setDetail={setDetail} addCart={addCart}
                    currentPage={currentPage} setCurrentPage={setCurrentPage}
                    search={search} setSearch={setSearch}
                  />
                )}
                {tab === "brands" && (
                  <BrandsTab c={c} navigateToBrand={navigateToBrand} brandPage={brandPage} setBrandPage={setBrandPage} wishlist={wishlist} toggleWish={toggleWish} setDetail={setDetail} addCart={addCart} products={products} />
                )}
                {tab === "chat"     && <ChatTab     c={c} chats={chats} setChats={setChats} active={activeChat} setActive={setActiveChat} currentUser={currentUser}/>}
                {tab === "wishlist" && <WishlistTab c={c} wishlist={wishlist} toggleWish={toggleWish} setDetail={setDetail} products={products}/>}
                {tab === "cart"     && <CartTab     c={c} cart={cart} setCart={setCart} setDetail={setDetail} products={products}/>}
                {tab === "profile"  && (
                  <ProfileTab
                    c={c} dark={dark} setDark={setDark}
                    userMode={userMode} setScreen={setScreen} setMode={setMode}
                    sellerMobiles={sellerMobiles} setSellerMobiles={setSellerMobiles}
                    showAddMobile={showAddMobile} setShowAddMobile={setShowAddMobile}
                    newMobile={newMobile} setNewMobile={setNewMobile}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {cartOpen && <CartDrawer c={c} cart={cart} setCart={setCart} setCartOpen={setCartOpen} setDetail={setDetail} products={products}/>}
      
      {zoomedImage && (
        <div
          onClick={() => setZoomedImage(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.85)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            cursor: "zoom-out",
            backdropFilter: "blur(8px)",
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              position: "relative",
              maxWidth: "90%",
              maxHeight: "90%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <button
              onClick={() => setZoomedImage(null)}
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                background: "rgba(0,0,0,0.6)",
                border: "none",
                width: 28,
                height: 28,
                borderRadius: "50%",
                color: "#FFF",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s",
                zIndex: 10,
                padding: 0,
              }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(0,0,0,0.8)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(0,0,0,0.6)"}
            >
              <X size={16} strokeWidth={2.5} />
            </button>
            <img
              src={zoomedImage}
              alt="Zoomed phone"
              style={{
                maxWidth: "100%",
                maxHeight: "85vh",
                objectFit: "contain",
                borderRadius: 16,
                boxShadow: "0 24px 64px rgba(0,0,0,0.6)",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
