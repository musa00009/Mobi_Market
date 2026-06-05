import { Home, MessageCircle, Heart, Smartphone, Tag, Package } from "lucide-react";

const NAV_ITEMS = [
  { id:"home",        Icon:Home,          label:"Home" },
  { id:"products",    Icon:Smartphone,    label:"Products" },
  { id:"my-products", Icon:Package,       label:"My Products" },
  { id:"brands",      Icon:Tag,           label:"Brands" },
  { id:"chat",        Icon:MessageCircle, label:"Messages" },
  { id:"wishlist",    Icon:Heart,         label:"Wishlist" },
];

export default function SellerSidebar({ c, tab, wishlist, chats = [], handleTabChange }) {
  const unreadCount = chats.reduce((a, ch) => a + (ch.unread || 0), 0);
  const items = NAV_ITEMS.map(item => {
    if (item.id === "wishlist") return { ...item, badge: wishlist.length };
    if (item.id === "chat") return { ...item, badge: unreadCount };
    return item;
  });

  return (
    <div id="app-sidebar" style={{ width:232, borderRight:`1px solid ${c.cardB}`, background:c.nav, padding:"24px 16px", display:"flex", flexDirection:"column", gap:8, flexShrink:0, position:"fixed", top:92, left:0, height:"calc(100vh - 92px)", overflowY:"auto", zIndex:40 }}>
      {items.map(({ id, Icon, label, badge }) => {
        const active = tab === id;
        return (
          <button
            key={id}
            onClick={() => handleTabChange(id)}
            style={{ display:"flex", alignItems:"center", gap:10, padding:"12px 14px", borderRadius:14, border:`1px solid ${active ? c.p : c.cardB}`, background:active ? `${c.p}18` : "transparent", color:active ? c.p : c.text, fontWeight:active ? 700 : 600, fontSize:15, position:"relative", textAlign:"left", width:"100%" }}
          >
            <Icon size={20} strokeWidth={active ? 2.2 : 1.8}/>
            <span>{label}</span>
            {badge > 0 && (
              <div style={{ marginLeft:"auto", width:18, height:18, borderRadius:"50%", background:c.r, color:"#FFF", fontSize:10, fontWeight:900, display:"flex", alignItems:"center", justifyContent:"center", animation:"badge-pop 0.3s ease" }}>
                {badge}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
