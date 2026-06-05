import { useState } from "react";
import { ShoppingCart, User, MapPin, Settings, LogOut, ChevronDown } from "lucide-react";
import { MobiMarketLogo, SunIcon, MoonIcon } from "../../assets/icons";

export default function BuyerNavbar({ c, dark, setDark, cart, cartOpen, setCartOpen, tab, handleTabChange, setMode, setScreen }) {
  const [profileOpen, setProfileOpen] = useState(false);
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

        {/* Profile Dropdown */}
        <div style={{ position: "relative" }}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: 7, 
              padding: "0 14px",
              height: 40,
              borderRadius: 12, 
              border: `1px solid ${tab === "profile" || profileOpen ? c.p : c.cardB}`, 
              background: tab === "profile" || profileOpen ? `${c.p}18` : `${c.input}66`,
              backdropFilter: "blur(8px)",
              color: tab === "profile" || profileOpen ? c.p : c.sub, 
              fontWeight: tab === "profile" || profileOpen ? 700 : 500, 
              fontSize: 14,
              cursor: "pointer",
              transition: "all 0.2s",
              boxShadow: "inset 0 1px 2px rgba(255, 255, 255, 0.1)"
            }}
          >
            <User size={18} strokeWidth={tab === "profile" || profileOpen ? 2.2 : 1.8}/>
            Profile
            <ChevronDown size={14} style={{ marginLeft: 4 }} />
          </button>

          {profileOpen && (
            <>
              <div onClick={() => setProfileOpen(false)} style={{ position:"fixed", top:0, left:0, right:0, bottom:0, zIndex:100 }}/>
              <div style={{
                position: "absolute",
                top: 50,
                right: 0,
                width: 200,
                background: c.card,
                border: `1px solid ${c.cardB}`,
                borderRadius: 16,
                padding: 8,
                boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
                zIndex: 101,
                display: "flex",
                flexDirection: "column",
                gap: 4
              }}>
                <button 
                  onClick={() => {
                    handleTabChange("profile");
                    setProfileOpen(false);
                  }}
                  style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                  borderRadius: 10, background: "transparent", border: "none",
                  cursor: "pointer", color: c.text, fontWeight: 600, fontSize: 14, textAlign: "left"
                }}
                onMouseEnter={e => e.currentTarget.style.background = c.input}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <Settings size={16} color={c.sub} /> Account Settings
                </button>
                <div style={{ height: 1, background: c.cardB, margin: "4px 0" }}/>
                <button 
                  onClick={() => {
                    setMode("guest");
                    setScreen("splash");
                  }}
                  style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                  borderRadius: 10, background: "transparent", border: "none",
                  cursor: "pointer", color: c.r, fontWeight: 600, fontSize: 14, textAlign: "left"
                }}
                onMouseEnter={e => e.currentTarget.style.background = `${c.r}18`}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </>
          )}
        </div>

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
