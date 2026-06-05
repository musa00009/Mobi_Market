import { useState } from "react";
import { Search, Bell, User, ChevronDown, Sun, Moon, MapPin, LogOut, Settings } from "lucide-react";
import { T } from "../../theme/theme";
import { MobiMarketLogo, SunIcon, MoonIcon } from "../../assets/icons";

export default function AdminNavbar({ dark, setDark, setMode, setScreen, setActiveMenu }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const c = T(dark);
  const bgColor = c.card;
  const textColor = c.text;
  const borderColor = c.cardB;
  const inputBg = c.input;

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
      justifyContent: "space-between",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
    }}>
      {/* Left - Logo & Title */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <MobiMarketLogo size={36}/>
        <div>
          <div style={{ fontSize: 15, fontWeight: 900, color: c.text, letterSpacing: -0.5 }}>MobiMarket Admin</div>
          <div style={{ fontSize: 10, color: c.sub, display: "flex", alignItems: "center", gap: 3 }}>
            <MapPin size={9}/> Dashboard
          </div>
        </div>
      </div>

      {/* Center - Search */}
      <div style={{
        flex: 1,
        maxWidth: 400,
        marginLeft: 60,
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: `${c.input}AA`,
        backdropFilter: "blur(8px)",
        borderRadius: 13,
        padding: "0 14px",
        height: 40,
        border: `1px solid ${c.cardB}`,
        boxShadow: "inset 0 1px 2px rgba(255, 255, 255, 0.1)"
      }}>
        <Search size={16} color={c.sub} />
        <input
          placeholder="Search products, orders..."
          style={{
            flex: 1,
            border: "none",
            background: "transparent",
            color: c.text,
            fontSize: 14,
            outline: "none",
            fontFamily: "inherit"
          }}
        />
      </div>

      {/* Right - Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginLeft: 60 }}>

        {/* Notifications */}
        <div style={{ position: "relative" }}>
          <button 
            onClick={() => setNotifOpen(!notifOpen)}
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
              position: "relative",
              transition: "all 0.2s",
              boxShadow: "inset 0 1px 2px rgba(255, 255, 255, 0.1)"
            }}>
            <Bell size={18} color={c.sub} />
            <div style={{
              position: "absolute",
              top: 8,
              right: 8,
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: c.r,
              boxShadow: `0 0 6px ${c.r}88`
            }} />
          </button>

          {/* Notifications Dropdown */}
          {notifOpen && (
            <>
              <div onClick={() => setNotifOpen(false)} style={{ position:"fixed", top:0, left:0, right:0, bottom:0, zIndex:100 }}/>
              <div style={{
                position: "absolute",
                top: 50,
                right: -60,
                width: 320,
                background: c.card,
                border: `1px solid ${c.cardB}`,
                borderRadius: 16,
                padding: 16,
                boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
                zIndex: 101,
                display: "flex",
                flexDirection: "column",
                gap: 12
              }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: c.text, marginBottom: 4 }}>Notifications</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ padding: 12, borderRadius: 12, background: c.bg2 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: c.text }}>New Seller Registration</div>
                    <div style={{ fontSize: 12, color: c.sub, marginTop: 4 }}>"Usman Raza" is pending ID verification.</div>
                  </div>
                  <div style={{ padding: 12, borderRadius: 12, background: c.bg2 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: c.text }}>High Value Order</div>
                    <div style={{ fontSize: 12, color: c.sub, marginTop: 4 }}>Order #203523 total exceeds $1,000.</div>
                  </div>
                </div>
                <button style={{
                  padding: "8px 0", width: "100%", background: "transparent", border: "none",
                  cursor: "pointer", color: c.p, fontWeight: 600, fontSize: 13, marginTop: 4
                }}>
                  View All Notifications
                </button>
              </div>
            </>
          )}
        </div>

        {/* Theme Toggle */}
        <button 
          onClick={() => setDark(!dark)}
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
            color: c.text,
            transition: "all 0.2s",
            boxShadow: "inset 0 1px 2px rgba(255, 255, 255, 0.1)"
          }}
        >
          {dark ? <SunIcon size={19} /> : <MoonIcon size={19} />}
        </button>

        {/* User Profile */}
        <div style={{ position: "relative" }}>
          <div 
            onClick={() => setProfileOpen(!profileOpen)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              paddingLeft: 12,
              borderLeft: `1px solid ${c.cardB}`,
              cursor: "pointer"
            }}
          >
            <div style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: `linear-gradient(135deg, ${c.p}, #9B8FFF)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFF"
            }}>
              <User size={18} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ fontSize: 13, fontWeight: "700", color: c.text }}>Admin</span>
              <ChevronDown size={14} color={c.sub} />
            </div>
          </div>

          {/* Profile Dropdown */}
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
                    setActiveMenu("settings");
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
                    setScreen("login");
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


      </div>
    </div>
  );
}
