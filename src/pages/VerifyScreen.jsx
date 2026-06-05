import { ArrowLeft, CheckCircle, User, Upload, Camera } from "lucide-react";

export default function VerifyScreen({ c, vStep, setVStep, scanPct, scanning, idDone, setIdDone, setScreen, startScan, globalStyles }) {
  return (
    <div style={{ minHeight:"100vh", background:c.bg === "#000000" ? "radial-gradient(ellipse at 30% 20%,#1a0f3a,#000)" : "radial-gradient(ellipse at 30% 20%,#c8d0ff,#e8ecff)", fontFamily:"'Plus Jakarta Sans',sans-serif", display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <style>{globalStyles}</style>
      <div style={{ width:"100%", maxWidth:440 }}>
        <button
          onClick={() => setScreen("login")}
          style={{ width:40, height:40, borderRadius:13, background:c.input, border:`1px solid ${c.cardB}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:24 }}
        >
          <ArrowLeft size={18} color={c.text}/>
        </button>

        <div style={{ fontSize:11, color:c.p, fontWeight:700, letterSpacing:2, textTransform:"uppercase", marginBottom:5 }}>IDENTITY CHECK</div>
        <div style={{ fontSize:28, fontWeight:900, color:c.text, letterSpacing:-0.8, marginBottom:20 }}>Verification 🔐</div>

        {/* Steps */}
        <div style={{ display:"flex", gap:10, marginBottom:32 }}>
          {[["ID Card", 1], ["Face Scan", 2], ["Done", 3]].map(([lbl, s]) => {
            const done = vStep > s, active = vStep === s;
            return (
              <div key={s} style={{ flex:1, padding:"12px 0", borderRadius:14, background:done ? `${c.g}18` : active ? `${c.p}18` : c.input, border:`1.5px solid ${done ? c.g : active ? c.p : c.cardB}`, textAlign:"center" }}>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"center" }}>
                  {done ? <CheckCircle size={18} color={c.g}/> : active ? <div style={{ width:18, height:18, borderRadius:"50%", border:`2px solid ${c.p}`, display:"flex", alignItems:"center", justifyContent:"center" }}><div style={{ width:8, height:8, borderRadius:"50%", background:c.p }}/></div> : <div style={{ width:18, height:18, borderRadius:"50%", border:`2px solid ${c.muted}` }}/>}
                </div>
                <div style={{ fontSize:10, color:done ? c.g : active ? c.p : c.sub, fontWeight:700, marginTop:5 }}>{lbl}</div>
              </div>
            );
          })}
        </div>

        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:16 }}>
          {/* Step 1: ID Upload */}
          {vStep === 1 && <>
            <div onClick={() => setIdDone(true)} style={{ width:"100%", height:180, borderRadius:22, border:`2px dashed ${idDone ? c.g : c.p}`, background:c.input, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:10, cursor:"pointer", transition:"all 0.3s", boxShadow:idDone ? `0 0 28px ${c.g}22` : `0 0 20px ${c.p}11` }}>
              {idDone ? <CheckCircle size={52} color={c.g}/> : <Upload size={44} color={c.p} strokeWidth={1.5}/>}
              <div style={{ color:idDone ? c.g : c.text, fontWeight:700, fontSize:15 }}>{idDone ? "CNIC Uploaded!" : "Upload CNIC / Passport"}</div>
              <div style={{ color:c.sub, fontSize:12 }}>{idDone ? "Secure & encrypted" : "Click to upload · Front & Back"}</div>
            </div>
            <div style={{ display:"flex", gap:10, width:"100%" }}>
              <button onClick={() => setIdDone(true)} style={{ flex:1, padding:13, borderRadius:13, border:`1px solid ${c.cardB}`, background:c.input, color:c.text, cursor:"pointer", fontWeight:600, display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
                <Camera size={16}/> Camera
              </button>
              <button onClick={() => setIdDone(true)} style={{ flex:1, padding:13, borderRadius:13, border:`1px solid ${c.cardB}`, background:c.input, color:c.text, cursor:"pointer", fontWeight:600, display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
                <Upload size={16}/> Gallery
              </button>
            </div>
            <button onClick={() => idDone && setVStep(2)} style={{ width:"100%", padding:16, borderRadius:16, background:idDone ? `linear-gradient(135deg,${c.p},#9B8FFF)` : c.input, border:"none", color:idDone ? "#FFF" : c.muted, fontSize:15, fontWeight:800, cursor:idDone ? "pointer" : "default", transition:"all 0.3s" }}>
              {idDone ? "Next: Face Scan →" : "Upload to Continue"}
            </button>
          </>}

          {/* Step 2: Face Scan */}
          {vStep === 2 && <>
            <div style={{ width:200, height:260, borderRadius:100, border:`3px solid ${scanning ? c.a : c.p}`, background:c.input, display:"flex", alignItems:"center", justifyContent:"center", position:"relative", overflow:"hidden", boxShadow:scanning ? `0 0 40px ${c.a}44` : `0 0 20px ${c.p}22`, transition:"all 0.3s" }}>
              <User size={80} color="rgba(255,255,255,0.15)" strokeWidth={1}/>
              {scanning && <div style={{ position:"absolute", left:0, right:0, height:3, background:`linear-gradient(90deg,transparent,${c.a},transparent)`, animation:"scanline 0.8s ease-in-out infinite", boxShadow:`0 0 16px ${c.a}` }}/>}
              {scanPct > 0 && <div style={{ position:"absolute", bottom:0, left:0, right:0, height:`${scanPct}%`, background:`linear-gradient(180deg,transparent,${c.a}20)`, transition:"height 0.05s" }}/>}
            </div>
            {scanPct > 0 && (
              <div style={{ width:"100%", height:5, background:c.input, borderRadius:5 }}>
                <div style={{ height:"100%", width:`${scanPct}%`, background:`linear-gradient(90deg,${c.p},${c.a})`, borderRadius:5, transition:"width 0.05s" }}/>
              </div>
            )}
            <div style={{ fontSize:14, color:scanPct === 100 ? c.g : c.sub, fontWeight:scanPct === 100 ? 700 : 400, textAlign:"center" }}>
              {scanPct === 100 ? "✅ Face verified!" : scanning ? `Scanning ${Math.round(scanPct)}%...` : "Position your face in the frame"}
            </div>
            <button
              onClick={!scanning && scanPct < 100 ? startScan : undefined}
              style={{ width:"100%", padding:16, borderRadius:16, background:scanPct === 100 ? `linear-gradient(135deg,${c.g},${c.a})` : `linear-gradient(135deg,${c.p},#9B8FFF)`, border:"none", color:"#FFF", fontSize:15, fontWeight:800, cursor:scanning ? "default" : "pointer", opacity:scanning ? 0.7 : 1 }}
            >
              {scanPct === 100 ? "✅ Complete!" : scanning ? `Scanning ${Math.round(scanPct)}%...` : "Start Face Scan"}
            </button>
          </>}

          {/* Step 3: Success */}
          {vStep === 3 && (
            <div style={{ textAlign:"center" }}>
              <div style={{ width:110, height:110, borderRadius:35, background:`linear-gradient(135deg,${c.g},${c.a})`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px", boxShadow:`0 20px 50px ${c.g}44` }}>
                <CheckCircle size={56} color="#FFF" strokeWidth={2}/>
              </div>
              <div style={{ fontSize:28, fontWeight:900, color:c.text }}>Identity Verified!</div>
              <div style={{ color:c.sub, marginTop:8, fontSize:14, lineHeight:1.7 }}>Your account is secured & ready.</div>
              <div style={{ display:"flex", gap:12, marginTop:24 }}>
                {[[c.g, <Upload size={20}/>, "ID Verified"], [c.a, <User size={20}/>, "Face Matched"]].map(([col, ico, lbl]) => (
                  <div key={lbl} style={{ flex:1, padding:"16px 0", borderRadius:18, background:`${col}12`, border:`1.5px solid ${col}33`, textAlign:"center" }}>
                    <div style={{ display:"flex", justifyContent:"center", color:col }}>{ico}</div>
                    <div style={{ fontSize:12, color:col, marginTop:5, fontWeight:700 }}>{lbl}</div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => { setScreen("home"); setVStep(1); setIdDone(false); }}
                style={{ marginTop:24, width:"100%", padding:16, borderRadius:16, background:`linear-gradient(135deg,${c.p},#9B8FFF)`, border:"none", color:"#FFF", fontSize:16, fontWeight:800, cursor:"pointer", boxShadow:`0 8px 24px ${c.p}44` }}
              >
                Enter MobiMarket 🚀
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
