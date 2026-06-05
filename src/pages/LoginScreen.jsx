import { useState } from "react";
import { ArrowLeft, Lock, User, Phone as PhoneIcon, MapPin, Loader } from "lucide-react";
import Field from "../components/ui/Field";
import { login, signup } from "../api";

export default function LoginScreen({ c, dark, userMode, setScreen, authTab, setAuthTab, globalStyles, setCurrentUser }) {
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [name,     setName]     = useState("");
  const [city,     setCity]     = useState("");
  const [phone,    setPhone]    = useState("");
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);

  const handleAuth = async () => {
    setError(""); setLoading(true);
    try {
      if (authTab === "signup") {
        if (!name || !email || !password) { setError("Name, email and password are required."); setLoading(false); return; }
        const data = await signup({ name, email, password, role: userMode, city, phone_number: phone });
        setCurrentUser(data.user);
        setScreen("verify");
      } else {
        if (!email || !password) { setError("Email and password are required."); setLoading(false); return; }
        const data = await login(email, password, userMode);
        setCurrentUser(data.user);
        setScreen("verify");
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight:"100vh", background:dark ? "radial-gradient(ellipse at 30% 20%,#1a0f3a,#000)" : "radial-gradient(ellipse at 30% 20%,#c8d0ff,#e8ecff)", fontFamily:"'Plus Jakarta Sans',sans-serif", display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <style>{globalStyles}</style>
      <div style={{ width:"100%", maxWidth:440 }}>
        <button
          onClick={() => setScreen("splash")}
          style={{ width:40, height:40, borderRadius:13, background:c.input, border:`1px solid ${c.cardB}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:24 }}
        >
          <ArrowLeft size={18} color={c.text}/>
        </button>

        <div style={{ fontSize:11, color:c.p, fontWeight:700, letterSpacing:2, textTransform:"uppercase", marginBottom:5 }}>{userMode} MODE</div>
        <div style={{ fontSize:30, fontWeight:900, color:c.text, letterSpacing:-1, marginBottom:24 }}>
          {userMode === "seller" ? "Sell on MobiMarket" : userMode === "admin" ? "Admin Portal" : "Welcome Back"}
        </div>

        {/* Login/Signup tabs — Admin can't sign up */}
        <div style={{ display:"flex", background:c.input, borderRadius:14, padding:4, marginBottom:24, border:`1px solid ${c.cardB}` }}>
          {(userMode === "admin" ? ["login"] : ["login", "signup"]).map(t => (
            <button key={t} onClick={() => setAuthTab(t)} style={{ flex:1, padding:"12px 0", borderRadius:11, border:"none", background:authTab === t ? c.p : "transparent", color:authTab === t ? "#FFF" : c.sub, fontWeight:700, fontSize:15, cursor:"pointer", transition:"all 0.2s" }}>
              {t === "login" ? "Sign In" : "Sign Up"}
            </button>
          ))}
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {authTab === "signup" && <>
            <Field label="Full Name"    placeholder="Muhammad Ali"      Icon={User}      c={c} value={name}  onChange={e => setName(e.target.value)}/>
            <Field label="Phone Number" placeholder="+92 300 0000000"   Icon={PhoneIcon} c={c} value={phone} onChange={e => setPhone(e.target.value)}/>
            <Field label="City"         placeholder="Lahore"            Icon={MapPin}    c={c} value={city}  onChange={e => setCity(e.target.value)}/>
          </>}

          <Field label="Email"    placeholder={`${userMode}@mobimarket.pk`} Icon={User} c={c} value={email}    onChange={e => setEmail(e.target.value)}/>
          <Field label="Password" placeholder="••••••••" type="password"    Icon={Lock} c={c} value={password} onChange={e => setPassword(e.target.value)}/>

          {error && (
            <div style={{ color:c.r, fontSize:13, fontWeight:700, textAlign:"center", padding:"10px 14px", borderRadius:12, background:`${c.r}14`, border:`1px solid ${c.r}33` }}>
              ⚠️ {error}
            </div>
          )}

          {authTab === "login" && (
            <div style={{ textAlign:"right", marginTop:-6 }}>
              <span style={{ fontSize:13, color:c.p, cursor:"pointer", fontWeight:600 }}>Forgot Password?</span>
            </div>
          )}

          <button
            onClick={handleAuth}
            disabled={loading}
            style={{ padding:16, borderRadius:16, background:loading ? c.input : `linear-gradient(135deg,${c.p},#9B8FFF)`, border:"none", color:loading ? c.sub : "#FFF", fontSize:16, fontWeight:800, cursor:loading ? "not-allowed" : "pointer", boxShadow:loading ? "none" : `0 8px 24px ${c.p}44`, display:"flex", alignItems:"center", justifyContent:"center", gap:10 }}
          >
            {loading ? <><Loader size={18} style={{ animation:"spin 1s linear infinite" }}/> Verifying...</> : "Continue →"}
          </button>

          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ flex:1, height:1, background:c.cardB }}/><span style={{ fontSize:12, color:c.muted }}>or continue with</span><div style={{ flex:1, height:1, background:c.cardB }}/>
          </div>

          <div style={{ display:"flex", gap:10 }}>
            {[["G", "#EA4335"], ["f", "#1877F2"], ["", "#000"]].map(([l, bg], i) => (
              <button key={i} style={{ flex:1, padding:14, borderRadius:13, border:`1px solid ${c.cardB}`, background:c.input, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                {i === 2 ? (
                  <svg viewBox="0 0 24 24" width={20} height={20}>
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.37 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" fill={dark ? "#CCC" : "#333"}/>
                  </svg>
                ) : (
                  <span style={{ fontSize:16, fontWeight:900, color:bg }}>{l}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
