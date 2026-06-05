import { ShoppingCart, User, MapPin } from "lucide-react";
import { MobiMarketLogo, SunIcon, MoonIcon } from "../../assets/icons";

export default function Navbar({ c, dark, setDark, cart, cartOpen, setCartOpen, tab, handleTabChange }) {
  return (
    <div style={{ 
      position: "fixed", 
      top: 28,
      left: 0,
      right: 0,
      zIndex: 50, 
      background: `${c.nav}CC`,
      backdropFilter: "blur(12px)",
      borderBottom: `1px solid ${c.cardB}`, 
      padding: "0 32px", 
      height: 64, 
      display: "flex", 
      alignItems: "center", 
      gap: 16,
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <MobiMarketLogo size={36}/>
        <div>
          <div style={{ fontSize: 15, fontWeight: 900, color: c.text, letterSpacing: -0.5 }}>MobiMarket</div>
          <div style={{ fontSize: 10, color: c.sub, display: "flex", alignItems: "center", gap: 3 }}>
            <MapPin size={9}/> Lahore, Punjab
          </div>
        </div>
      </div>

      <div style={{ flex: 1 }}/>

      {/* Right actions */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {/* Cart */}
        <button
          onClick={() => setCartOpen(o => !o)}
          style={{ 
            position: "relative", 
            width: 40, 
            height: 40, 
            borderRadius: 13, 
            background: cartOpen ? `${c.p}18` : `${c.input}AA`,
            backdropFilter: "blur(8px)",
            border: `1px solid ${cartOpen ? c.p : c.cardB}`, 
            cursor: "pointer", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center", 
            transition: "all 0.2s",
            boxShadow: "inset 0 1px 2px rgba(255, 255, 255, 0.1)"
          }}
        >
          <ShoppingCart size={19} color={cartOpen ? c.p : c.sub}/>
          {cart.length > 0 && (
            <div style={{ 
              position: "absolute", 
              top: -5, 
              right: -5, 
              width: 18, 
              height: 18, 
              borderRadius: "50%", 
              background: c.r, 
              color: "#FFF", 
              fontSize: 10, 
              fontWeight: 900, 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              boxShadow: `0 2px 8px ${c.r}66` 
            }}>
              {cart.length}
            </div>
          )}
        </button>

        {/* Profile */}
        <button
          onClick={() => handleTabChange("profile")}
          style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: 7, 
            padding: "0 14px",
            height: 40,
            borderRadius: 12, 
            border: `1px solid ${tab === "profile" ? c.p : c.cardB}`, 
            background: tab === "profile" ? `${c.p}18` : `${c.input}66`,
            backdropFilter: "blur(8px)",
            color: tab === "profile" ? c.p : c.sub, 
            fontWeight: tab === "profile" ? 700 : 500, 
            fontSize: 14,
            cursor: "pointer",
            transition: "all 0.2s",
            boxShadow: "inset 0 1px 2px rgba(255, 255, 255, 0.1)"
          }}
        >
          <User size={18} strokeWidth={tab === "profile" ? 2.2 : 1.8}/>
          Profile
        </button>

        {/* Theme toggle */}
        <button
          onClick={() => setDark(d => !d)}
          style={{ 
            width: 40, 
            height: 40, 
            borderRadius: 13, 
            background: `${c.input}AA`,
            backdropFilter: "blur(8px)",
            border: `1px solid ${c.cardB}`, 
            cursor: "pointer", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center",
            transition: "all 0.2s",
            boxShadow: "inset 0 1px 2px rgba(255, 255, 255, 0.1)"
          }}
        >
          {dark ? <SunIcon size={19}/> : <MoonIcon size={19}/>}
        </button>
      </div>
    </div>
  );
}
