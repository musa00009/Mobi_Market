import { useState, useEffect } from "react";
import { BarChart3, Package, DollarSign, FileDown, Download, Users, Settings as SettingsIcon, Bell, Shield, Palette, Trash2, CheckCircle } from "lucide-react";
import { T } from "../../theme/theme";
import AdminNavbar from "../../components/admin/AdminNavbar";
import AdminSidebar from "../../components/admin/AdminSidebar";
import SummaryCard from "../../components/admin/SummaryCard";
import RevenueChart from "../../components/admin/RevenueChart";
import DonutChart from "../../components/admin/DonutChart";
import RecentOrdersTable from "../../components/admin/RecentOrdersTable";
import TopSellingProducts from "../../components/admin/TopSellingProducts";

export default function AdminDashboard({ c, dark, setDark, globalStyles, setMode, setScreen, products = [], setProducts }) {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [userFilter, setUserFilter] = useState("All");
  const [users, setUsers] = useState([]);
  const [adminFormOpen, setAdminFormOpen] = useState(false);
  const [newAdmin, setNewAdmin] = useState({ name: "", email: "", password: "", city: "", phone_number: "" });
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ totalOrders: 0, totalRevenue: 0, totalProducts: 0, totalUsers: 0 });

  useEffect(() => {
    if (activeMenu === "customers" || activeMenu === "admins") {
      fetch("http://localhost:5000/api/users")
        .then(res => res.json())
        .then(data => { if (Array.isArray(data)) setUsers(data); })
        .catch(err => console.error("Error fetching users:", err));
    }
    if (activeMenu === "dashboard" || activeMenu === "purchases") {
      fetch("http://localhost:5000/api/orders")
        .then(res => res.json())
        .then(data => { if (Array.isArray(data)) setOrders(data); })
        .catch(err => console.error("Error fetching orders:", err));
    }
    if (activeMenu === "dashboard") {
      fetch("http://localhost:5000/api/stats")
        .then(res => res.json())
        .then(data => setStats(data))
        .catch(err => console.error("Error fetching stats:", err));
    }
  }, [activeMenu]);

  const handleAddAdmin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newAdmin, role: "admin" })
      });
      const data = await res.json();
      if (res.ok) {
        setUsers([data.user, ...users]);
        setAdminFormOpen(false);
        setNewAdmin({ name: "", email: "", password: "", city: "", phone_number: "" });
        alert("Admin account created successfully!");
      } else {
        alert("Error: " + data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to connect to server.");
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to permanently delete this product?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: "admin" })
      });
      if (res.ok) {
        setProducts(prev => prev.filter(p => p.id !== id));
      } else {
        alert("Failed to delete product.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleVerifyUser = async (id) => {
    if (!window.confirm("Verify this user?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/users/${id}/verify`, { method: "PATCH" });
      if (res.ok) {
        setUsers(users.map(u => u.id === id ? { ...u, verified: 1 } : u));
      } else {
        alert("Failed to verify user.");
      }
    } catch (err) { console.error(err); }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Permanently delete this user?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/users/${id}`, { method: "DELETE" });
      if (res.ok) {
        setUsers(users.filter(u => u.id !== id));
      } else {
        alert("Failed to delete user.");
      }
    } catch (err) { console.error(err); }
  };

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
      <AdminNavbar dark={dark} setDark={setDark} setMode={setMode} setScreen={setScreen} setActiveMenu={setActiveMenu} />
      
      {/* Spacer: banner (28px) + navbar (64px) = 92px */}
      <div style={{ height: 92, flexShrink: 0 }}/>

      <div style={{ display: "flex", flex: 1 }}>
        <AdminSidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} dark={dark} />
        
        {/* Main scrollable content */}
        <div id="main-content" style={{ flex:1, overflow:"auto", width:"100%", marginLeft:232 }}>
          <div style={{ padding: "28px 40px", width:"100%" }}>
          {activeMenu === "dashboard" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {/* Page Title & Actions */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div>
                  <h1 style={{ fontSize: 32, fontWeight: "900", color: c.text, marginBottom: 6, letterSpacing: "-0.5px" }}>
                    Dashboard
                  </h1>
                  <p style={{ fontSize: 14, color: c.sub, fontWeight: "500" }}>
                    Welcome back! Here's what's happening with your business today.
                  </p>
                </div>
                <div style={{ display: "flex", gap: 12 }}>
                  <button style={{
                    display: "flex", alignItems: "center", gap: 8, padding: "0 14px", height: 40,
                    borderRadius: 12, background: c.card, border: `1px solid ${c.cardB}`,
                    cursor: "pointer", color: c.sub, fontWeight: 600, fontSize: 13, transition: "all 0.2s",
                  }} onMouseEnter={e => {e.target.style.background = c.input}} onMouseLeave={e => {e.target.style.background = c.card}}>
                    <FileDown size={14} /> Export CSV
                  </button>
                  <button style={{
                    display: "flex", alignItems: "center", gap: 8, padding: "0 14px", height: 40,
                    borderRadius: 12, background: `linear-gradient(135deg,${c.p},#9B8FFF)`, border: "none",
                    cursor: "pointer", color: "#FFF", fontWeight: 700, fontSize: 13, transition: "all 0.2s",
                    boxShadow: `0 4px 12px ${c.p}44`
                  }}>
                    <Download size={14} /> Report
                  </button>
                </div>
              </div>

              {/* Summary Cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
                <SummaryCard
                  title="Total Orders"
                  value={stats.totalOrders.toLocaleString()}
                  growth={0}
                  icon={BarChart3}
                  dark={dark}
                />
                <SummaryCard
                  title="Total Revenue (Completed)"
                  value={`PKR ${Number(stats.totalRevenue).toLocaleString("en-PK")}`}
                  growth={0}
                  icon={DollarSign}
                  dark={dark}
                />
                <SummaryCard
                  title="Total Active Listings"
                  value={stats.totalProducts.toLocaleString()}
                  growth={0}
                  icon={Package}
                  dark={dark}
                />
                <SummaryCard
                  title="Registered Users"
                  value={stats.totalUsers.toLocaleString()}
                  growth={0}
                  icon={Users}
                  dark={dark}
                />
              </div>

              {/* Charts Section */}
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
                <RevenueChart dark={dark} />
                <DonutChart dark={dark} />
              </div>

              {/* Tables Section */}
              <div style={{ display: "grid", gap: 20 }}>
                <RecentOrdersTable dark={dark} orders={orders} />
              </div>

              {/* Top Selling */}
              <div style={{ display: "grid", gap: 20 }}>
                <TopSellingProducts dark={dark} products={products} />
              </div>
            </div>
          )}

          {activeMenu === "products" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div>
                  <h1 style={{ fontSize: 32, fontWeight: "900", color: c.text, marginBottom: 6, letterSpacing: "-0.5px" }}>Products Management</h1>
                  <p style={{ fontSize: 14, color: c.sub, fontWeight: "500" }}>Manage all active listings and inventory on the platform.</p>
                </div>
                <button style={{
                  display: "flex", alignItems: "center", gap: 8, padding: "0 14px", height: 40,
                  borderRadius: 12, background: `linear-gradient(135deg,${c.p},#9B8FFF)`, border: "none",
                  cursor: "pointer", color: "#FFF", fontWeight: 700, fontSize: 13, transition: "all 0.2s",
                  boxShadow: `0 4px 12px ${c.p}44`
                }}>+ Add Product</button>
              </div>

              <div style={{ background: c.card, borderRadius: 18, border: `1px solid ${c.cardB}`, padding: 24, overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${c.cardB}` }}>
                      <th style={{ padding: "12px 0", textAlign: "left", fontSize: 12, fontWeight: "700", color: c.sub, textTransform: "uppercase" }}>PRODUCT</th>
                      <th style={{ padding: "12px 0", textAlign: "left", fontSize: 12, fontWeight: "700", color: c.sub, textTransform: "uppercase" }}>BRAND</th>
                      <th style={{ padding: "12px 0", textAlign: "left", fontSize: 12, fontWeight: "700", color: c.sub, textTransform: "uppercase" }}>PRICE</th>
                      <th style={{ padding: "12px 0", textAlign: "left", fontSize: 12, fontWeight: "700", color: c.sub, textTransform: "uppercase" }}>CONDITION</th>
                      <th style={{ padding: "12px 0", textAlign: "left", fontSize: 12, fontWeight: "700", color: c.sub, textTransform: "uppercase" }}>STATUS</th>
                      <th style={{ padding: "12px 0", textAlign: "center", fontSize: 12, fontWeight: "700", color: c.sub, textTransform: "uppercase" }}>ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p, idx) => (
                      <tr key={idx} style={{ borderBottom: idx < products.length - 1 ? `1px solid ${c.cardB}` : "none", transition: "all 0.2s" }} onMouseEnter={e => e.currentTarget.style.background = c.bg2} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                        <td style={{ padding: "14px 10px", fontSize: 13, color: c.text, fontWeight: 700 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 32, height: 32, borderRadius: 8, background: `${c.p}22`, display: "flex", alignItems: "center", justifyContent: "center" }}>📱</div>
                            {p.name}
                          </div>
                        </td>
                        <td style={{ padding: "14px 10px", fontSize: 13, color: c.sub }}>{p.brand}</td>
                        <td style={{ padding: "14px 10px", fontSize: 13, color: c.text, fontWeight: 700 }}>{p.price_f || `PKR ${p.price}`}</td>
                        <td style={{ padding: "14px 10px", fontSize: 13, color: c.sub }}>{p.condition_s || p.condition}</td>
                        <td style={{ padding: "14px 10px" }}>
                          <span style={{ padding: "4px 10px", borderRadius: 4, fontSize: 12, fontWeight: "600", background: "rgba(0, 229, 160, 0.15)", color: c.g }}>Active</span>
                        </td>
                        <td style={{ padding: "14px 10px", textAlign: "center" }}>
                          <button onClick={() => handleDeleteProduct(p.id)} style={{ background: "transparent", border: "none", cursor: "pointer", color: c.r, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeMenu === "purchases" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              <div>
                <h1 style={{ fontSize: 32, fontWeight: "900", color: c.text, marginBottom: 6, letterSpacing: "-0.5px" }}>Purchases</h1>
                <p style={{ fontSize: 14, color: c.sub, fontWeight: "500" }}>Track all platform transactions and orders.</p>
              </div>
              <RecentOrdersTable dark={dark} orders={orders} />
            </div>
          )}

          {activeMenu === "customers" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div>
                  <h1 style={{ fontSize: 32, fontWeight: "900", color: c.text, marginBottom: 6, letterSpacing: "-0.5px" }}>Customers</h1>
                  <p style={{ fontSize: 14, color: c.sub, fontWeight: "500" }}>Manage your registered users and their details.</p>
                </div>
              </div>
              
              <div style={{ display: "flex", gap: 12, overflowX: "auto" }}>
                {["All", "Buyer", "Seller"].map(filterType => (
                  <button
                    key={filterType}
                    onClick={() => setUserFilter(filterType)}
                    style={{
                      padding: "8px 16px",
                      borderRadius: 20,
                      background: userFilter === filterType ? c.p : "transparent",
                      border: `1px solid ${userFilter === filterType ? c.p : c.cardB}`,
                      color: userFilter === filterType ? "#FFF" : c.sub,
                      fontWeight: 600,
                      fontSize: 13,
                      cursor: "pointer",
                      transition: "all 0.2s"
                    }}
                  >
                    {filterType === "All" ? "All Users" : `${filterType}s`}
                  </button>
                ))}
              </div>

              <div style={{ background: c.card, borderRadius: 18, border: `1px solid ${c.cardB}`, padding: 24, overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${c.cardB}` }}>
                      <th style={{ padding: "12px 0", textAlign: "left", fontSize: 12, fontWeight: "700", color: c.sub, textTransform: "uppercase" }}>USER</th>
                      <th style={{ padding: "12px 0", textAlign: "left", fontSize: 12, fontWeight: "700", color: c.sub, textTransform: "uppercase" }}>ROLE</th>
                      <th style={{ padding: "12px 0", textAlign: "left", fontSize: 12, fontWeight: "700", color: c.sub, textTransform: "uppercase" }}>JOIN DATE</th>
                      <th style={{ padding: "12px 0", textAlign: "left", fontSize: 12, fontWeight: "700", color: c.sub, textTransform: "uppercase" }}>STATUS</th>
                      <th style={{ padding: "12px 0", textAlign: "center", fontSize: 12, fontWeight: "700", color: c.sub, textTransform: "uppercase" }}>ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users
                      .filter(u => u.role !== "admin" && (userFilter === "All" || (u.role && u.role.toLowerCase() === userFilter.toLowerCase())))
                      .map((user, idx, arr) => (
                      <tr key={user.id || idx} style={{ borderBottom: idx < arr.length - 1 ? `1px solid ${c.cardB}` : "none", transition: "all 0.2s" }} onMouseEnter={e => e.currentTarget.style.background = c.bg2} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                        <td style={{ padding: "14px 10px", fontSize: 13, color: c.text, fontWeight: 700 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${c.p}, #9B8FFF)`, display: "flex", alignItems: "center", justifyContent: "center", color: "#FFF" }}>
                              <Users size={16} />
                            </div>
                            {user.name}
                          </div>
                        </td>
                        <td style={{ padding: "14px 10px", fontSize: 13, color: c.sub, textTransform: "capitalize" }}>{user.role}</td>
                        <td style={{ padding: "14px 10px", fontSize: 13, color: c.sub }}>
                          {user.created_at ? new Date(user.created_at).toLocaleDateString() : "N/A"}
                        </td>
                        <td style={{ padding: "14px 10px" }}>
                          <span style={{ 
                            padding: "4px 10px", borderRadius: 4, fontSize: 12, fontWeight: "600", 
                            background: user.verified === 1 ? "rgba(0, 229, 160, 0.15)" : "rgba(255, 216, 0, 0.15)",
                            color: user.verified === 1 ? c.g : c.y
                          }}>{user.verified === 1 ? "Verified" : "Pending"}</span>
                        </td>
                        <td style={{ padding: "14px 10px", textAlign: "center" }}>
                          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
                            {user.verified !== 1 && (
                              <button onClick={() => handleVerifyUser(user.id)} title="Verify User" style={{ background: "transparent", border: "none", cursor: "pointer", color: c.g }}>
                                <CheckCircle size={16} />
                              </button>
                            )}
                            <button onClick={() => handleDeleteUser(user.id)} title="Delete User" style={{ background: "transparent", border: "none", cursor: "pointer", color: c.r }}>
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeMenu === "admins" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div>
                  <h1 style={{ fontSize: 32, fontWeight: "900", color: c.text, marginBottom: 6, letterSpacing: "-0.5px" }}>Admins</h1>
                  <p style={{ fontSize: 14, color: c.sub, fontWeight: "500" }}>Manage administrative accounts and permissions.</p>
                </div>
                <button onClick={() => setAdminFormOpen(true)} style={{ padding: "10px 20px", borderRadius: 12, background: c.p, color: "#fff", fontWeight: 700, border: "none", cursor: "pointer" }}>
                  + Add Admin
                </button>
              </div>

              <div style={{ background: c.card, borderRadius: 18, border: `1px solid ${c.cardB}`, padding: 24, overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${c.cardB}` }}>
                      <th style={{ padding: "12px 0", textAlign: "left", fontSize: 12, fontWeight: "700", color: c.sub, textTransform: "uppercase" }}>ADMIN</th>
                      <th style={{ padding: "12px 0", textAlign: "left", fontSize: 12, fontWeight: "700", color: c.sub, textTransform: "uppercase" }}>EMAIL</th>
                      <th style={{ padding: "12px 0", textAlign: "left", fontSize: 12, fontWeight: "700", color: c.sub, textTransform: "uppercase" }}>JOIN DATE</th>
                      <th style={{ padding: "12px 0", textAlign: "center", fontSize: 12, fontWeight: "700", color: c.sub, textTransform: "uppercase" }}>ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users
                      .filter(u => u.role === "admin")
                      .map((user, idx, arr) => (
                      <tr key={user.id || idx} style={{ borderBottom: idx < arr.length - 1 ? `1px solid ${c.cardB}` : "none", transition: "all 0.2s" }} onMouseEnter={e => e.currentTarget.style.background = c.bg2} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                        <td style={{ padding: "14px 10px", fontSize: 13, color: c.text, fontWeight: 700 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${c.p}, #9B8FFF)`, display: "flex", alignItems: "center", justifyContent: "center", color: "#FFF" }}>
                              <Shield size={16} />
                            </div>
                            {user.name}
                          </div>
                        </td>
                        <td style={{ padding: "14px 10px", fontSize: 13, color: c.sub }}>{user.email}</td>
                        <td style={{ padding: "14px 10px", fontSize: 13, color: c.sub }}>
                          {user.created_at ? new Date(user.created_at).toLocaleDateString() : "N/A"}
                        </td>
                        <td style={{ padding: "14px 10px", textAlign: "center" }}>
                          <button onClick={() => handleDeleteUser(user.id)} title="Delete Admin" style={{ background: "transparent", border: "none", cursor: "pointer", color: c.r }}>
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Add Admin Overlay Pop-up */}
              {adminFormOpen && (
                <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)" }}>
                  <div style={{ background: c.card, padding: 32, borderRadius: 24, width: 400, border: `1px solid ${c.cardB}`, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}>
                    <h2 style={{ margin: 0, marginBottom: 8, fontSize: 24, fontWeight: 800, color: c.text }}>New Admin</h2>
                    <p style={{ margin: 0, marginBottom: 24, fontSize: 14, color: c.sub }}>Create a new administrative account.</p>
                    <form onSubmit={handleAddAdmin} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                      <input required type="text" placeholder="Full Name" value={newAdmin.name} onChange={e => setNewAdmin({...newAdmin, name: e.target.value})} style={{ padding: 12, borderRadius: 12, border: `1px solid ${c.cardB}`, background: c.input, color: c.text, outline: "none", width: "100%", boxSizing: "border-box" }} />
                      <input required type="email" placeholder="Email Address" value={newAdmin.email} onChange={e => setNewAdmin({...newAdmin, email: e.target.value})} style={{ padding: 12, borderRadius: 12, border: `1px solid ${c.cardB}`, background: c.input, color: c.text, outline: "none", width: "100%", boxSizing: "border-box" }} />
                      <input required type="password" placeholder="Password" value={newAdmin.password} onChange={e => setNewAdmin({...newAdmin, password: e.target.value})} style={{ padding: 12, borderRadius: 12, border: `1px solid ${c.cardB}`, background: c.input, color: c.text, outline: "none", width: "100%", boxSizing: "border-box" }} />
                      <div style={{ display: "flex", gap: 12 }}>
                        <input type="text" placeholder="City" value={newAdmin.city} onChange={e => setNewAdmin({...newAdmin, city: e.target.value})} style={{ flex: 1, padding: 12, borderRadius: 12, border: `1px solid ${c.cardB}`, background: c.input, color: c.text, outline: "none", boxSizing: "border-box" }} />
                        <input type="text" placeholder="Phone" value={newAdmin.phone_number} onChange={e => setNewAdmin({...newAdmin, phone_number: e.target.value})} style={{ flex: 1, padding: 12, borderRadius: 12, border: `1px solid ${c.cardB}`, background: c.input, color: c.text, outline: "none", boxSizing: "border-box" }} />
                      </div>
                      <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                        <button type="button" onClick={() => setAdminFormOpen(false)} style={{ flex: 1, padding: 12, borderRadius: 12, border: `1px solid ${c.cardB}`, background: "transparent", color: c.text, fontWeight: 600, cursor: "pointer" }}>Cancel</button>
                        <button type="submit" style={{ flex: 1, padding: 12, borderRadius: 12, border: "none", background: c.p, color: "#fff", fontWeight: 600, cursor: "pointer" }}>Create Admin</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeMenu === "analytics" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              <div>
                <h1 style={{ fontSize: 32, fontWeight: "900", color: c.text, marginBottom: 6, letterSpacing: "-0.5px" }}>Analytics & Reports</h1>
                <p style={{ fontSize: 14, color: c.sub, fontWeight: "500" }}>Deep dive into your platform's performance metrics.</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
                <RevenueChart dark={dark} />
                <DonutChart dark={dark} />
              </div>
              <TopSellingProducts dark={dark} />
            </div>
          )}

          {activeMenu === "settings" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              <div>
                <h1 style={{ fontSize: 32, fontWeight: "900", color: c.text, marginBottom: 6, letterSpacing: "-0.5px" }}>Platform Settings</h1>
                <p style={{ fontSize: 14, color: c.sub, fontWeight: "500" }}>Configure global application preferences.</p>
              </div>

              <div style={{ background: c.card, borderRadius: 18, border: `1px solid ${c.cardB}`, padding: 24 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                  

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 20, borderBottom: `1px solid ${c.cardB}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      <div style={{ width: 48, height: 48, borderRadius: 12, background: `${c.a}18`, display: "flex", alignItems: "center", justifyContent: "center" }}><Shield color={c.a} /></div>
                      <div>
                        <div style={{ fontSize: 16, fontWeight: 700, color: c.text }}>Require ID Verification</div>
                        <div style={{ fontSize: 13, color: c.sub, marginTop: 4 }}>Force all new sellers to undergo ID verification before listing products.</div>
                      </div>
                    </div>
                    <div style={{ width: 44, height: 24, borderRadius: 12, background: c.g, position: "relative", cursor: "pointer" }}>
                      <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#FFF", position: "absolute", top: 2, right: 2 }} />
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      <div style={{ width: 48, height: 48, borderRadius: 12, background: `${c.r}18`, display: "flex", alignItems: "center", justifyContent: "center" }}><Bell color={c.r} /></div>
                      <div>
                        <div style={{ fontSize: 16, fontWeight: 700, color: c.text }}>Email Notifications</div>
                        <div style={{ fontSize: 13, color: c.sub, marginTop: 4 }}>Receive daily summary reports of new orders and users.</div>
                      </div>
                    </div>
                    <div style={{ width: 44, height: 24, borderRadius: 12, background: c.cardB, position: "relative", cursor: "pointer" }}>
                      <div style={{ width: 20, height: 20, borderRadius: "50%", background: c.sub, position: "absolute", top: 2, left: 2 }} />
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
