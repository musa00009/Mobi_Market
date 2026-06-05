import { useState } from "react";
import { Package, Plus, Trash2, Loader, ImageIcon, Tag } from "lucide-react";
import { addProduct, deleteProduct } from "../../api";
import { BRANDS } from "../../constants/brands";

export default function MyProductsTab({ c, currentUser, products, setProducts, showAddMobile, setShowAddMobile, newMobile, setNewMobile }) {

  const [saving,   setSaving]  = useState(false);
  const [deleting, setDel]     = useState(null); // id being deleted
  const [error,    setError]   = useState("");

  // Only show this seller's own listings
  const myEmail   = currentUser?.email || "";
  const myListings = (products || []).filter(p => p.seller_email === myEmail);

  const handleAdd = async () => {
    if (!newMobile.name || !newMobile.brand || !newMobile.price) {
      setError("Name, brand and price are required."); return;
    }
    setError(""); setSaving(true);
    try {
      const created = await addProduct({
        name:        newMobile.name,
        brand:       newMobile.brand,
        price:       newMobile.price,
        condition_s: newMobile.condition || "New",
        city:        newMobile.city || "",
        seller_name: currentUser?.name  || "Seller",
        seller_email: myEmail,
        image_url:   newMobile.image || null,
        tag:         "",
      });
      setProducts(prev => [created, ...prev]);
      setNewMobile({ name:"", brand:"", price:"", condition:"New", image:"", city:"" });
      setShowAddMobile(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setDel(id);
    try {
      await deleteProduct(id, myEmail, currentUser?.role || "seller");
      setProducts(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setDel(null);
    }
  };

  return (
    <div className="fade-up">
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:24 }}>
        <div>
          <h2 style={{ fontSize:28, fontWeight:900, color:c.text, marginBottom:4, letterSpacing:-0.5 }}>My Products</h2>
          <p style={{ fontSize:14, color:c.sub }}>Manage the products you are selling on MobiMarket.</p>
        </div>
        <button onClick={() => setShowAddMobile(true)} style={{ padding:"12px 20px", borderRadius:14, background:`${c.p}18`, border:`1px solid ${c.p}`, color:c.p, fontSize:14, cursor:"pointer", fontWeight:800, display:"flex", alignItems:"center", gap:8 }}>
          <Plus size={18}/> Add New Product
        </button>
      </div>

      {error && <div style={{ color:c.r, fontSize:13, fontWeight:700, padding:"10px 14px", borderRadius:12, background:`${c.r}14`, border:`1px solid ${c.r}33`, marginBottom:16 }}>⚠️ {error}</div>}

      {myListings.length === 0 ? (
        <div style={{ padding:60, borderRadius:24, background:c.card, border:`1px solid ${c.cardB}`, textAlign:"center", display:"flex", flexDirection:"column", alignItems:"center" }}>
          <div style={{ width:80, height:80, borderRadius:24, background:`${c.input}`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:20 }}>
            <Package size={36} color={c.muted}/>
          </div>
          <h3 style={{ fontSize:18, fontWeight:800, color:c.text, marginBottom:8 }}>No products yet</h3>
          <p style={{ fontSize:14, color:c.sub, maxWidth:300, lineHeight:1.5 }}>You haven't uploaded any products for sale. Click the button above to add your first listing.</p>
        </div>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(300px, 1fr))", gap:20 }}>
          {myListings.map((mobile) => (
            <div key={mobile.id} style={{ padding:20, borderRadius:20, background:c.card, border:`1px solid ${c.cardB}`, display:"flex", flexDirection:"column" }}>
              {mobile.image_url && (
                <div style={{ width:"100%", height:160, borderRadius:12, marginBottom:16, background:c.input, overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <img
                    src={mobile.image_url}
                    alt={mobile.name}
                    crossOrigin="anonymous"
                    style={{ width:"100%", height:"100%", objectFit:"contain" }}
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
                          img.parentElement.style.backgroundColor = `rgba(${r}, ${g}, ${b}, ${a / 255})`;
                        }
                      } catch (_) {}
                    }}
                    onError={(e) => e.target.style.display='none'}
                  />
                </div>
              )}
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
                <div>
                  <div style={{ fontSize:18, fontWeight:800, color:c.text, marginBottom:4 }}>{mobile.name}</div>
                  <div style={{ display:"inline-flex", padding:"4px 10px", borderRadius:8, background:c.input, color:c.sub, fontSize:11, fontWeight:700 }}>
                    {mobile.brand} · {mobile.condition_s}{mobile.city && ` · ${mobile.city}`}
                  </div>
                </div>
                <button onClick={() => handleDelete(mobile.id)} disabled={deleting === mobile.id} style={{ width:36, height:36, borderRadius:12, background:`${c.r}14`, border:`1px solid ${c.r}33`, color:c.r, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.2s", opacity: deleting === mobile.id ? 0.5 : 1 }}>
                  {deleting === mobile.id ? <Loader size={14} style={{ animation:"spin 1s linear infinite" }}/> : <Trash2 size={16}/>}
                </button>
              </div>
              <div style={{ marginTop:"auto", display:"flex", alignItems:"center", justifyContent:"space-between", paddingTop:16, borderTop:`1px solid ${c.cardB}` }}>
                <div style={{ fontSize:13, color:c.sub, fontWeight:600 }}>Asking Price</div>
                <div style={{ fontSize:20, fontWeight:900, color:c.p }}>{mobile.price_f}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Mobile Modal */}
      {showAddMobile && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.7)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center" }} onClick={() => setShowAddMobile(false)}>
          <div onClick={e => e.stopPropagation()} style={{ width:460, background:c.card, borderRadius:24, padding:28, maxHeight:"90vh", overflowY:"auto" }}>
            <div style={{ fontSize:18, fontWeight:800, color:c.text, marginBottom:16 }}>Add New Mobile</div>
            {error && <div style={{ color:c.r, fontSize:13, fontWeight:700, padding:"8px 12px", borderRadius:10, background:`${c.r}14`, marginBottom:12 }}>⚠️ {error}</div>}
            <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:20 }}>
              {/* Phone Model */}
              <div style={{ display:"flex", alignItems:"center", gap:10, background:c.input, borderRadius:12, padding:"10px 14px", border:`1px solid ${c.cardB}` }}>
                <input value={newMobile.name || ""} onChange={e => setNewMobile(m => ({ ...m, name:e.target.value }))} placeholder="Phone Model (e.g. Pixel 7 Pro)" style={{ flex:1, border:"none", background:"transparent", color:c.text, fontSize:13, fontFamily:"inherit", outline:"none" }}/>
              </div>

              {/* Brand dropdown */}
              <div style={{ display:"flex", alignItems:"center", gap:10, background:c.input, borderRadius:12, padding:"10px 14px", border:`1px solid ${newMobile.brand ? c.p : c.cardB}`, transition:"border 0.2s" }}>
                <Tag size={16} color={newMobile.brand ? c.p : c.sub}/>
                <select
                  value={newMobile.brand || ""}
                  onChange={e => setNewMobile(m => ({ ...m, brand: e.target.value }))}
                  style={{ flex:1, border:"none", background:"transparent", color: newMobile.brand ? c.text : c.sub, fontSize:13, fontFamily:"inherit", outline:"none", cursor:"pointer" }}
                >
                  <option value="" disabled style={{ background:c.bg, color:c.sub }}>-- Select Brand --</option>
                  {BRANDS.map(b => (
                    <option key={b} value={b} style={{ background:c.bg, color:c.text }}>{b}</option>
                  ))}
                </select>
              </div>

              {/* Price */}
              <div style={{ display:"flex", alignItems:"center", gap:10, background:c.input, borderRadius:12, padding:"10px 14px", border:`1px solid ${c.cardB}` }}>
                <input value={newMobile.price || ""} onChange={e => setNewMobile(m => ({ ...m, price:e.target.value }))} placeholder="Price (e.g. 85000)" style={{ flex:1, border:"none", background:"transparent", color:c.text, fontSize:13, fontFamily:"inherit", outline:"none" }}/>
              </div>

              {/* City */}
              <div style={{ display:"flex", alignItems:"center", gap:10, background:c.input, borderRadius:12, padding:"10px 14px", border:`1px solid ${c.cardB}` }}>
                <input value={newMobile.city || ""} onChange={e => setNewMobile(m => ({ ...m, city:e.target.value }))} placeholder="City (e.g. Lahore)" style={{ flex:1, border:"none", background:"transparent", color:c.text, fontSize:13, fontFamily:"inherit", outline:"none" }}/>
              </div>

              {/* Image upload */}
              <div style={{ display:"flex", alignItems:"center", gap:10, background:c.input, borderRadius:12, padding:"10px 14px", border:`1px solid ${c.cardB}` }}>
                <ImageIcon size={16} color={c.sub}/>
                <input type="file" accept="image/*" onChange={e => {
                  if (e.target.files?.[0]) {
                    const reader = new FileReader();
                    reader.onload = ev => setNewMobile(m => ({ ...m, image: ev.target.result }));
                    reader.readAsDataURL(e.target.files[0]);
                  }
                }} style={{ flex:1, border:"none", background:"transparent", color:c.text, fontSize:13, fontFamily:"inherit", outline:"none", cursor:"pointer" }}/>
              </div>
              {newMobile.image && (
                <img src={newMobile.image} alt="preview" style={{ width:"100%", height:120, objectFit:"cover", borderRadius:12 }}/>
              )}

              {/* Condition select */}
              <div style={{ display:"flex", alignItems:"center", gap:10, background:c.input, borderRadius:12, padding:"10px 14px", border:`1px solid ${c.cardB}` }}>
                <select value={newMobile.condition || "New"} onChange={e => setNewMobile(m => ({ ...m, condition:e.target.value }))} style={{ flex:1, border:"none", background:"transparent", color:c.text, fontSize:13, fontFamily:"inherit", outline:"none" }}>
                  <option style={{ background:c.bg, color:c.text }}>New</option>
                  <option style={{ background:c.bg, color:c.text }}>Excellent</option>
                  <option style={{ background:c.bg, color:c.text }}>Good</option>
                  <option style={{ background:c.bg, color:c.text }}>Fair</option>
                </select>
              </div>
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={() => setShowAddMobile(false)} style={{ flex:1, padding:14, borderRadius:14, background:c.input, border:`1px solid ${c.cardB}`, color:c.text, fontSize:15, fontWeight:800, cursor:"pointer" }}>Cancel</button>
              <button onClick={handleAdd} disabled={saving} style={{ flex:1, padding:14, borderRadius:14, background:saving ? c.input : `${c.p}18`, border:`1px solid ${c.p}`, color:saving ? c.sub : c.p, fontSize:15, fontWeight:800, cursor:saving ? "not-allowed" : "pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
                {saving ? <><Loader size={16} style={{ animation:"spin 1s linear infinite" }}/> Saving...</> : "Add Mobile"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
