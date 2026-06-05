import { useState } from "react";
import { User, Camera, Edit3, Save, Mail, Phone as PhoneIcon, MapPin, LogOut, Package, TrendingUp, Star, Bell, Shield, Lock, CreditCard, HelpCircle, Globe, ChevronRight, Plus, Trash2, Check } from "lucide-react";
import Toggle from "../components/ui/Toggle";
import SettingRow from "../components/ui/SettingRow";
import Field from "../components/ui/Field";

export default function ProfileTab({ c, dark, setDark, userMode, setScreen, setMode, sellerMobiles, setSellerMobiles, showAddMobile, setShowAddMobile, newMobile, setNewMobile }) {
  const mode = userMode || "guest";
  const modeColor = { seller:c.g, buyer:c.p, admin:c.o, guest:c.sub }[mode] || c.sub;
  const [editing, setEditing] = useState(false);
  const [showPwdModal, setPwdModal] = useState(false);
  const [profile, setProfile] = useState({ name:"M. Roman Amjid", email:"roman@mobimarket.pk", phone:"+92 300 1234567", city:"Lahore", bio:"Trusted seller · 45 sales" });
  const [draft, setDraft] = useState({ ...profile });
  const [settings, setSettings] = useState({ notifs:true, location:true, twofa:false, newsletter:false });
  const [lang, setLang] = useState("English");
  const [showLang, setShowLang] = useState(false);
  const saveProfile = () => { setProfile({ ...draft }); setEditing(false); };

  return (
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, padding:"24px 0", alignItems:"start" }}>
      {/* Left column */}
      <div>
        {/* Profile card */}
        <div style={{ padding:20, borderRadius:22, background:c.card, border:`1px solid ${c.cardB}`, marginBottom:18 }}>
          <div style={{ display:"flex", alignItems:"center", gap:14 }}>
            <div style={{ position:"relative" }}>
              <div style={{ width:74, height:74, borderRadius:22, background:`linear-gradient(135deg,${c.p},#9B8FFF)`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <User size={36} color="#FFF"/>
              </div>
              {editing && <div style={{ position:"absolute", bottom:-4, right:-4, width:24, height:24, borderRadius:8, background:c.p, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}><Camera size={13} color="#FFF"/></div>}
            </div>
            <div style={{ flex:1 }}>
              {editing ? (
                <input value={draft.name} onChange={e => setDraft(d => ({ ...d, name:e.target.value }))} style={{ width:"100%", fontSize:16, fontWeight:800, color:c.text, background:c.input, border:`1px solid ${c.cardB}`, borderRadius:10, padding:"6px 10px", fontFamily:"inherit", marginBottom:4, outline:"none" }}/>
              ) : (
                <div style={{ fontSize:17, fontWeight:900, color:c.text }}>{profile.name}</div>
              )}
              <div style={{ display:"inline-flex", padding:"3px 10px", borderRadius:20, background:`${modeColor}18`, border:`1px solid ${modeColor}33`, color:modeColor, fontSize:10, fontWeight:800, textTransform:"uppercase", letterSpacing:0.8, marginTop:4 }}>{mode}</div>
            </div>
            {mode !== "guest" && (
              editing ? (
                <button onClick={saveProfile} style={{ padding:"8px 14px", borderRadius:12, background:`linear-gradient(135deg,${c.g},${c.a})`, border:"none", color:"#FFF", fontSize:13, cursor:"pointer", fontWeight:700, display:"flex", alignItems:"center", gap:5 }}><Save size={14}/> Save</button>
              ) : (
                <button onClick={() => { setDraft({ ...profile }); setEditing(true); }} style={{ padding:"8px 14px", borderRadius:12, background:`${c.p}18`, border:`1px solid ${c.p}33`, color:c.p, fontSize:13, cursor:"pointer", fontWeight:700, display:"flex", alignItems:"center", gap:5 }}><Edit3 size={14}/> Edit</button>
              )
            )}
          </div>
          {editing && (
            <div style={{ marginTop:14, display:"flex", flexDirection:"column", gap:10 }}>
              {[["Email", Mail, "email"], ["Phone", PhoneIcon, "phone"], ["City", MapPin, "city"], ["Bio", User, "bio"]].map(([lbl, Ic, key]) => (
                <div key={key} style={{ display:"flex", alignItems:"center", gap:10, background:c.input, borderRadius:12, padding:"10px 14px", border:`1px solid ${c.cardB}` }}>
                  <Ic size={14} color={c.sub}/>
                  <input value={draft[key]} onChange={e => setDraft(d => ({ ...d, [key]:e.target.value }))} placeholder={lbl} style={{ flex:1, border:"none", background:"transparent", color:c.text, fontSize:13, fontFamily:"inherit", outline:"none" }}/>
                </div>
              ))}
            </div>
          )}
          {!editing && mode !== "guest" && (
            <div style={{ marginTop:14, display:"flex", flexDirection:"column", gap:6 }}>
              {[[Mail, profile.email], [PhoneIcon, profile.phone], [MapPin, profile.city]].map(([Ic, val], i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <Ic size={13} color={c.sub}/><span style={{ fontSize:13, color:c.sub }}>{val}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Stats */}
        {mode !== "guest" && (
          <div style={{ display:"flex", gap:10, marginBottom:18 }}>
            {[["12", <Package size={14}/>, "Listings"], ["45", <TrendingUp size={14}/>, "Sales"], ["4.8", <Star size={14} fill={c.y} color={c.y}/>, "Rating"]].map(([val, Ic, lbl]) => (
              <div key={lbl} style={{ flex:1, padding:"14px 0", borderRadius:18, background:c.card, border:`1px solid ${c.cardB}`, textAlign:"center" }}>
                <div style={{ display:"flex", justifyContent:"center", color:c.p, marginBottom:4 }}>{Ic}</div>
                <div style={{ fontSize:18, fontWeight:900, color:c.p }}>{val}</div>
                <div style={{ fontSize:10, color:c.sub, marginTop:2 }}>{lbl}</div>
              </div>
            ))}
          </div>
        )}

        {/* Seller listings have been moved to MyProductsTab */}

        <button onClick={() => { setScreen("splash"); setMode(null); }} style={{ width:"100%", padding:15, borderRadius:16, background:`${c.r}14`, border:`1px solid ${c.r}33`, color:c.r, fontSize:15, fontWeight:800, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:10 }}>
          <LogOut size={18}/> Sign Out
        </button>
      </div>

      {/* Right column */}
      <div>
        <div style={{ fontSize:11, color:c.sub, fontWeight:700, letterSpacing:1.5, textTransform:"uppercase", marginBottom:10, marginLeft:2 }}>Preferences</div>
        <div style={{ background:c.card, borderRadius:20, border:`1px solid ${c.cardB}`, overflow:"hidden", marginBottom:16 }}>
          <SettingRow Icon={Bell} label="Notifications" c={c} right={<Toggle on={settings.notifs} onChange={() => setSettings(s => ({ ...s, notifs:!s.notifs }))} accent={c.p}/>}/>
          <SettingRow Icon={MapPin} label="Location Services" c={c} right={<Toggle on={settings.location} onChange={() => setSettings(s => ({ ...s, location:!s.location }))} accent={c.p}/>}/>
          <SettingRow Icon={Shield} label="Two-Factor Auth" c={c} right={<Toggle on={settings.twofa} onChange={() => setSettings(s => ({ ...s, twofa:!s.twofa }))} accent={c.g}/> } last/>
        </div>

        <div style={{ fontSize:11, color:c.sub, fontWeight:700, letterSpacing:1.5, textTransform:"uppercase", marginBottom:10, marginLeft:2 }}>Account</div>
        <div style={{ background:c.card, borderRadius:20, border:`1px solid ${c.cardB}`, overflow:"hidden", marginBottom:16 }}>
          <div onClick={() => setShowLang(v => !v)} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"15px 16px", borderBottom:`1px solid ${c.cardB}`, cursor:"pointer" }}>
            <div style={{ display:"flex", gap:12, alignItems:"center" }}>
              <div style={{ width:36, height:36, borderRadius:11, background:c.input, display:"flex", alignItems:"center", justifyContent:"center" }}><Globe size={17} color={c.sub}/></div>
              <div>
                <div style={{ fontSize:14, fontWeight:600, color:c.text }}>Language</div>
                <div style={{ fontSize:11, color:c.sub, marginTop:1 }}>{lang}</div>
              </div>
            </div>
            <ChevronRight size={16} color={c.sub} style={{ transform:showLang ? "rotate(90deg)" : "none", transition:"transform 0.2s" }}/>
          </div>
          {showLang && (
            <div style={{ padding:"8px 16px 12px", borderBottom:`1px solid ${c.cardB}` }}>
              {["English", "اردو", "Punjabi"].map(l => (
                <div key={l} onClick={() => { setLang(l); setShowLang(false); }} style={{ padding:"10px 12px", borderRadius:10, background:lang === l ? `${c.p}18` : c.input, color:lang === l ? c.p : c.text, cursor:"pointer", fontWeight:lang === l ? 700 : 500, fontSize:14, marginBottom:4, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  {l}{lang === l && <Check size={14}/>}
                </div>
              ))}
            </div>
          )}
          <SettingRow Icon={Lock} label="Change Password" c={c} onClick={() => setPwdModal(true)} right={<ChevronRight size={16} color={c.sub}/>}/>
          <SettingRow Icon={Shield} label="Verification Status" c={c} right={<span style={{ fontSize:11, color:c.g, fontWeight:700 }}>✅ Verified</span>}/>
          <SettingRow Icon={CreditCard} label="Payment Methods" c={c} right={<ChevronRight size={16} color={c.sub}/>} last/>
        </div>

        <div style={{ background:c.card, borderRadius:20, border:`1px solid ${c.cardB}`, overflow:"hidden" }}>
          <SettingRow Icon={HelpCircle} label="Help & Support" c={c} right={<ChevronRight size={16} color={c.sub}/>}/>
          <SettingRow Icon={Shield} label="Privacy Policy" c={c} right={<ChevronRight size={16} color={c.sub}/>} last/>
        </div>
      </div>

      {/* Password Modal */}
      {showPwdModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.7)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center" }} onClick={() => setPwdModal(false)}>
          <div onClick={e => e.stopPropagation()} style={{ width:420, background:c.card, borderRadius:24, padding:28 }}>
            <div style={{ fontSize:18, fontWeight:800, color:c.text, marginBottom:16 }}>Change Password</div>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              <Field label="Current Password" placeholder="••••••••" type="password" Icon={Lock} c={c}/>
              <Field label="New Password" placeholder="••••••••" type="password" Icon={Lock} c={c}/>
              <Field label="Confirm New Password" placeholder="••••••••" type="password" Icon={Lock} c={c}/>
            </div>
            <button onClick={() => setPwdModal(false)} style={{ width:"100%", padding:14, borderRadius:14, background:`linear-gradient(135deg,${c.p},#9B8FFF)`, border:"none", color:"#FFF", fontSize:15, fontWeight:800, cursor:"pointer", marginTop:18 }}>Update Password</button>
          </div>
        </div>
      )}
    </div>
  );
}
