import { ChevronRight } from "lucide-react";
import { MobiMarketLogo, SunIcon, MoonIcon, BuyerIllustration, SellerIllustration } from "../assets/icons";

export default function SplashScreen({ c, dark, setDark, setMode, setScreen, globalStyles }) {
  return (
    <div style={{ minHeight:"100vh", background:dark ? "radial-gradient(ellipse at 30% 20%,#1a0f3a,#000)" : "radial-gradient(ellipse at 30% 20%,#c8d0ff,#e8ecff)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", fontFamily:"'Plus Jakarta Sans',sans-serif", padding:24 }}>
      <style>{globalStyles}</style>

      <button
        onClick={() => setDark(d => !d)}
        style={{ position:"fixed", top:24, right:24, width:44, height:44, borderRadius:14, background:dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,50,0.06)", border:`1px solid ${c.cardB}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}
      >
        {dark ? <SunIcon size={20}/> : <MoonIcon size={20}/>}
      </button>

      <div style={{ width:"100%", maxWidth:480 }}>
        {/* Logo */}
        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", marginBottom:44 }}>
          <MobiMarketLogo size={72}/>
          <div style={{ fontSize:36, fontWeight:900, color:c.text, letterSpacing:-1.5, marginTop:16 }}>MobiMarket</div>
          <div style={{ fontSize:12, color:c.sub, letterSpacing:3, marginTop:6, textTransform:"uppercase" }}>Pakistan's #1 Phone Marketplace</div>
        </div>

        {/* Mode cards */}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <button onClick={() => { setMode("buyer"); setScreen("login"); }} style={{ width:"100%", padding:"20px 24px", borderRadius:22, background:dark ? "linear-gradient(145deg,#1a1040,#0d0820)" : "linear-gradient(145deg,#EEF0FF,#E8EBFF)", border:`1.5px solid ${dark ? "rgba(108,99,255,0.35)" : "rgba(108,99,255,0.2)"}`, cursor:"pointer", display:"flex", alignItems:"center", gap:18, textAlign:"left" }}>
            <div style={{ width:72, height:72, borderRadius:18, background:"rgba(108,99,255,0.12)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <BuyerIllustration size={64}/>
            </div>
            <div>
              <div style={{ fontSize:18, fontWeight:900, color:c.text }}>Buy a Phone</div>
              <div style={{ fontSize:13, color:c.sub, marginTop:3 }}>Browse 1000+ verified listings</div>
            </div>
            <ChevronRight size={22} color={c.p} style={{ marginLeft:"auto" }}/>
          </button>

          <button onClick={() => { setMode("seller"); setScreen("login"); }} style={{ width:"100%", padding:"20px 24px", borderRadius:22, background:dark ? "linear-gradient(145deg,#0a2018,#051008)" : "linear-gradient(145deg,#EEF9F5,#E8F5F0)", border:`1.5px solid ${dark ? "rgba(0,229,160,0.3)" : "rgba(0,201,167,0.2)"}`, cursor:"pointer", display:"flex", alignItems:"center", gap:18, textAlign:"left" }}>
            <div style={{ width:72, height:72, borderRadius:18, background:"rgba(0,229,160,0.1)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <SellerIllustration size={64}/>
            </div>
            <div>
              <div style={{ fontSize:18, fontWeight:900, color:c.text }}>Sell My Phone</div>
              <div style={{ fontSize:13, color:c.sub, marginTop:3 }}>List & earn fast. Free signup.</div>
            </div>
            <ChevronRight size={22} color={c.g} style={{ marginLeft:"auto" }}/>
          </button>

          <div style={{ display:"flex", gap:12 }}>
            <button onClick={() => { setMode("guest"); setScreen("home"); }} style={{ flex:1, padding:"14px 0", borderRadius:16, background:"transparent", border:`1.5px solid ${c.cardB}`, color:c.sub, fontSize:14, cursor:"pointer", fontWeight:600 }}>
              👤 Guest
            </button>
            <button onClick={() => { setMode("admin"); setScreen("login"); }} style={{ flex:1, padding:"14px 0", borderRadius:16, background:`${c.o}12`, border:`1.5px solid ${c.o}33`, color:c.o, fontSize:14, cursor:"pointer", fontWeight:700 }}>
              ⚙️ Admin
            </button>
          </div>
        </div>

        {/* Role pills */}
        <div style={{ display:"flex", gap:10, justifyContent:"center", marginTop:28 }}>
          {[["Buyer", c.p], ["Seller", c.g], ["Admin", c.o], ["Guest", c.sub]].map(([m, col]) => (
            <div key={m} style={{ padding:"5px 14px", borderRadius:20, background:`${col}15`, color:col, fontSize:11, fontWeight:700, border:`1px solid ${col}30` }}>{m}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
