import { useState, useRef, useEffect } from "react";
import { Search, MessageCircle, User, ArrowLeft, Send, Phone as PhoneIcon, Menu, Plus, X, Trash2, Image, Video } from "lucide-react";
import * as api from "../api";

export default function ChatTab({ c, chats, setChats, active, setActive, currentUser }) {
  const [messages, setMessages]     = useState([]);
  const [msgsLoading, setMsgsLoading] = useState(false);
  const [msg, setMsg]               = useState("");
  const [searchChat, setSearchChat] = useState("");
  const [menuOpen, setMenuOpen]     = useState(false);
  const [mediaMenuOpen, setMediaMenuOpen] = useState(false);

  const bottomRef   = useRef(null);
  const fileInputRef= useRef(null);
  const menuRef     = useRef(null);

  const chat = chats.find(ch => ch.id === active);

  const filteredChats = chats.filter(ch =>
    ch.contact_name?.toLowerCase().includes(searchChat.toLowerCase()) ||
    ch.product_name?.toLowerCase().includes(searchChat.toLowerCase())
  );

  // ── Load messages when active chat changes ───────────────────────────
  useEffect(() => {
    if (!active) { setMessages([]); setMenuOpen(false); return; }
    setMsgsLoading(true);
    api.getChatMessages(active)
      .then(rows => setMessages(rows))
      .catch(err => console.warn("Could not load messages:", err))
      .finally(() => setMsgsLoading(false));
    // mark as read
    api.markChatRead(active).catch(() => {});
    setChats(prev => prev.map(ch => ch.id === active ? { ...ch, unread: 0 } : ch));
    setMenuOpen(false);
  }, [active]);

  // ── Scroll to bottom on new messages ────────────────────────────────
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ── Close menu on outside click ──────────────────────────────────────
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen]);

  // ── Send text message ────────────────────────────────────────────────
  const sendMsg = async () => {
    if (!msg.trim() || !active) return;
    const text = msg.trim();
    const timeStr = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    setMsg("");

    // optimistic local add
    const tempId = Date.now();
    const tempMsg = { id: tempId, sender: "me", msg_type: "text", content: text, time_str: timeStr, status: "sent" };
    setMessages(prev => [...prev, tempMsg]);
    updateLastMsg(text, "text");

    // persist to DB
    api.sendMessage(active, { sender: "me", msg_type: "text", content: text, time_str: timeStr, status: "sent" })
      .catch(err => console.warn("Message save failed:", err));
  };

  // ── Media upload via file picker ─────────────────────────────────────
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file || !active) return;
    e.target.value = "";
    setMediaMenuOpen(false);

    const reader = new FileReader();
    reader.onload = async (ev) => {
      const dataUrl = ev.target.result;
      const timeStr = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
      const isVideo = file.type.startsWith("video/");

      const tempMsg = { id: Date.now(), sender: "me", msg_type: "media", content: dataUrl, mime_type: file.type, time_str: timeStr, status: "sent" };
      setMessages(prev => [...prev, tempMsg]);
      updateLastMsg(isVideo ? "📹 Video" : "🖼️ Photo", "media");

      api.sendMessage(active, {
        sender: "me", msg_type: "media", content: dataUrl,
        mime_type: file.type, time_str: timeStr, status: "sent"
      }).catch(err => console.warn("Media save failed:", err));
    };
    reader.readAsDataURL(file);
  };

  // ── Delete conversation ──────────────────────────────────────────────
  const deleteConversation = async () => {
    setMenuOpen(false);
    setChats(prev => prev.filter(ch => ch.id !== active));
    setActive(null);
    api.deleteChat(active).catch(err => console.warn("Delete chat failed:", err));
  };

  // helper: update last message preview in sidebar
  const updateLastMsg = (content, msg_type) => {
    setChats(prev => prev.map(ch =>
      ch.id === active ? { ...ch, lastMsg: { content, msg_type } } : ch
    ));
  };

  const totalUnread = chats.reduce((a, ch) => a + (ch.unread || 0), 0);

  // ── Render a message bubble ─────────────────────────────────────────
  const renderBubble = (m, showAvatar) => {
    const isMe = m.sender === "me";
    return (
      <div style={{ display:"flex", justifyContent: isMe ? "flex-end" : "flex-start", gap:8, alignItems:"flex-end" }}>
        {!isMe && (
          <div style={{ width:28, height:28, borderRadius:8, background:`linear-gradient(135deg,${c.p},#9B8FFF)`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, visibility: showAvatar ? "visible" : "hidden" }}>
            <User size={14} color="#FFF"/>
          </div>
        )}
        <div style={{ display:"flex", flexDirection:"column", alignItems: isMe ? "flex-end" : "flex-start", gap:2, maxWidth:"60%" }}>
          {m.msg_type === "media" ? (
            <div style={{ borderRadius: isMe ? "18px 18px 4px 18px" : "18px 18px 18px 4px", overflow:"hidden", border: isMe ? "none" : `1px solid ${c.cardB}` }}>
              {m.mime_type?.startsWith("video/") ? (
                <video src={m.content} controls style={{ maxWidth:260, maxHeight:200, display:"block" }}/>
              ) : (
                <img src={m.content} alt="media" style={{ maxWidth:260, maxHeight:200, display:"block", objectFit:"cover" }}/>
              )}
            </div>
          ) : (
            <div style={{ padding:"10px 16px", borderRadius: isMe ? "18px 18px 4px 18px" : "18px 18px 18px 4px", background: isMe ? `linear-gradient(135deg,${c.p},#9B8FFF)` : c.card, color: isMe ? "#FFF" : c.text, fontSize:14, lineHeight:1.5, border: !isMe ? `1px solid ${c.cardB}` : "none", wordBreak:"break-word" }}>
              {m.content}
            </div>
          )}
          <div style={{ fontSize:11, color:c.muted, display:"flex", alignItems:"center", gap:4 }}>
            {m.time_str}
            {isMe && <span style={{ fontSize:10, color: m.status === "read" ? c.a : c.muted }}>{m.status === "read" ? "✓✓" : "✓"}</span>}
          </div>
        </div>
        {isMe && <div style={{ width:28, height:28, visibility:"hidden" }}/>}
      </div>
    );
  };

  return (
    <div style={{ display:"flex", height:"100%", gap:0, background:c.bg }}>

      {/* ── Chat list sidebar ── */}
      <div style={{ width:340, borderRight:`1px solid ${c.cardB}`, flexShrink:0, display:"flex", flexDirection:"column", background:c.nav }}>
        <div style={{ padding:"18px 16px 12px", borderBottom:`1px solid ${c.cardB}` }}>
          <div style={{ fontSize:20, fontWeight:900, color:c.text, letterSpacing:-0.8, marginBottom:12 }}>Messages</div>
          <div style={{ display:"flex", alignItems:"center", gap:8, background:c.input, borderRadius:14, padding:"8px 12px", border:`1px solid ${c.cardB}` }}>
            <Search size={16} color={c.sub}/>
            <input value={searchChat} onChange={e => setSearchChat(e.target.value)} placeholder="Search conversations..."
              style={{ flex:1, border:"none", background:"transparent", color:c.text, fontSize:13, fontFamily:"inherit", outline:"none" }}/>
            {searchChat && <X size={14} color={c.sub} style={{ cursor:"pointer" }} onClick={() => setSearchChat("")}/>}
          </div>
        </div>

        <div style={{ flex:1, overflowY:"auto", paddingBottom:8 }}>
          {filteredChats.length === 0 ? (
            <div style={{ padding:"40px 16px", textAlign:"center" }}>
              <MessageCircle size={40} color={c.muted} style={{ marginBottom:12 }}/>
              <div style={{ fontSize:13, color:c.sub, fontWeight:600 }}>No conversations yet</div>
              <div style={{ fontSize:12, color:c.muted, marginTop:6 }}>Tap Chat on a product to start</div>
            </div>
          ) : filteredChats.map(ch => {
            const last = ch.lastMsg;
            const preview = last
              ? (last.msg_type === "media" ? (last.content?.startsWith("data:video") ? "📹 Video" : "🖼️ Photo") : last.content)
              : "Tap to view conversation";
            return (
              <div key={ch.id} onClick={() => setActive(ch.id)}
                style={{ display:"flex", gap:12, alignItems:"center", padding:"10px 12px", borderBottom:`1px solid ${c.cardB}`, cursor:"pointer", background: active === ch.id ? `${c.p}15` : "transparent", transition:"all 0.2s", margin:"0 4px", borderRadius:"12px" }}
                onMouseEnter={e => e.currentTarget.style.background = `${c.p}08`}
                onMouseLeave={e => e.currentTarget.style.background = active === ch.id ? `${c.p}15` : "transparent"}
              >
                <div style={{ position:"relative", flexShrink:0 }}>
                  <div style={{ width:50, height:50, borderRadius:14, background:`linear-gradient(135deg,${c.p},#9B8FFF)`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <User size={22} color="#FFF"/>
                  </div>
                  {ch.unread > 0 && <div style={{ position:"absolute", top:-6, right:-6, width:22, height:22, borderRadius:"50%", background:c.r, color:"#FFF", fontSize:10, fontWeight:900, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:`0 2px 8px ${c.r}44` }}>{ch.unread}</div>}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
                    <div style={{ fontWeight: ch.unread > 0 ? 800 : 600, color:c.text, fontSize:14 }}>{ch.contact_name}</div>
                  </div>
                  <div style={{ fontSize:11, color:c.p, fontWeight:600, marginBottom:3 }}>{ch.product_name}</div>
                  <div style={{ fontSize:12, color: ch.unread > 0 ? c.text : c.sub, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis", fontWeight: ch.unread > 0 ? 600 : 400 }}>
                    {preview}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ padding:"12px 16px", borderTop:`1px solid ${c.cardB}`, fontSize:11, color:c.muted, textAlign:"center" }}>
          {totalUnread > 0 ? `${totalUnread} unread message${totalUnread > 1 ? "s" : ""}` : "All caught up ✓"}
        </div>
      </div>

      {/* ── Chat window ── */}
      {active && chat ? (
        <div style={{ flex:1, display:"flex", flexDirection:"column", background:c.bg }}>

          {/* Header */}
          <div style={{ padding:"12px 20px", display:"flex", alignItems:"center", gap:12, borderBottom:`1px solid ${c.cardB}`, background:c.card }}>
            <button onClick={() => setActive(null)} style={{ width:36, height:36, borderRadius:12, background:c.input, border:`1px solid ${c.cardB}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <ArrowLeft size={16} color={c.text}/>
            </button>
            <div style={{ width:44, height:44, borderRadius:14, background:`linear-gradient(135deg,${c.p},#9B8FFF)`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <User size={22} color="#FFF"/>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:800, color:c.text, fontSize:15 }}>{chat.contact_name}</div>
              <div style={{ fontSize:11, color:c.sub }}>{chat.product_name}</div>
            </div>
            <button style={{ width:36, height:36, borderRadius:12, background:c.input, border:`1px solid ${c.cardB}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:c.sub }}>
              <PhoneIcon size={16}/>
            </button>

            {/* ☰ Menu button */}
            <div style={{ position:"relative" }} ref={menuRef}>
              <button onClick={() => setMenuOpen(o => !o)}
                style={{ width:36, height:36, borderRadius:12, background: menuOpen ? c.p : c.input, border:`1px solid ${c.cardB}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color: menuOpen ? "#FFF" : c.sub, transition:"all 0.2s" }}>
                <Menu size={16}/>
              </button>
              {menuOpen && (
                <div style={{ position:"absolute", top:44, right:0, width:200, background:c.card, border:`1px solid ${c.cardB}`, borderRadius:14, boxShadow:`0 8px 32px #0004`, zIndex:100, overflow:"hidden", animation:"fadeIn 0.15s ease" }}>
                  <button onClick={deleteConversation}
                    style={{ width:"100%", padding:"12px 16px", background:"transparent", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:10, color:c.r, fontSize:14, fontWeight:600, textAlign:"left" }}
                    onMouseEnter={e => e.currentTarget.style.background = `${c.r}12`}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <Trash2 size={16}/> Delete Conversation
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Messages */}
          <div style={{ flex:1, overflowY:"auto", padding:"16px 20px", display:"flex", flexDirection:"column", gap:8 }}>
            {msgsLoading ? (
              <div style={{ textAlign:"center", color:c.muted, fontSize:13, paddingTop:40 }}>Loading messages…</div>
            ) : messages.length === 0 ? (
              <div style={{ textAlign:"center", color:c.muted, fontSize:13, paddingTop:60 }}>No messages yet. Say hello! 👋</div>
            ) : messages.map((m, i) => {
              const showAvatar = !messages[i - 1] || messages[i - 1].sender !== m.sender;
              return <div key={m.id || i}>{renderBubble(m, showAvatar)}</div>;
            })}
            <div ref={bottomRef}/>
          </div>

          {/* Input bar */}
          <div style={{ padding:"12px 16px", borderTop:`1px solid ${c.cardB}`, background:c.card, display:"flex", gap:8, alignItems:"flex-end" }}>

            {/* + Media button (moved to right) */}
            <div style={{ position:"relative" }}>
              <button onClick={() => setMediaMenuOpen(o => !o)}
                style={{ width:40, height:40, borderRadius:12, background: mediaMenuOpen ? `${c.p}18` : c.input, border:`1px solid ${c.cardB}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color: mediaMenuOpen ? c.p : c.sub, transition:"all 0.2s" }}>
                <Plus size={18}/>
              </button>
              {mediaMenuOpen && (
                <div style={{ position:"absolute", bottom:50, right:0, width:180, background:c.card, border:`1px solid ${c.cardB}`, borderRadius:14, boxShadow:`0 8px 32px #0004`, zIndex:100, overflow:"hidden" }}>
                  <button onClick={() => { fileInputRef.current.accept = "image/*"; fileInputRef.current.click(); }}
                    style={{ width:"100%", padding:"11px 16px", background:"transparent", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:10, color:c.text, fontSize:14, fontWeight:600, textAlign:"left" }}
                    onMouseEnter={e => e.currentTarget.style.background = `${c.p}10`}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <Image size={16} color={c.p}/> Photo
                  </button>
                  <div style={{ height:1, background:c.cardB }}/>
                  <button onClick={() => { fileInputRef.current.accept = "video/*"; fileInputRef.current.click(); }}
                    style={{ width:"100%", padding:"11px 16px", background:"transparent", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:10, color:c.text, fontSize:14, fontWeight:600, textAlign:"left" }}
                    onMouseEnter={e => e.currentTarget.style.background = `${c.p}10`}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <Video size={16} color={c.p}/> Video
                  </button>
                </div>
              )}
              <input ref={fileInputRef} type="file" accept="image/*,video/*" style={{ display:"none" }} onChange={handleFileSelect}/>
            </div>

            <input value={msg} onChange={e => setMsg(e.target.value)}
              onKeyDown={e => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), sendMsg())}
              placeholder="Type a message..."
              style={{ flex:1, padding:"10px 14px", borderRadius:12, border:`1px solid ${c.cardB}`, background:c.input, color:c.text, fontSize:14, fontFamily:"inherit", outline:"none", transition:"border 0.2s" }}
              onFocus={e => e.target.style.border = `1px solid ${c.p}`}
              onBlur={e => e.target.style.border = `1px solid ${c.cardB}`}/>
            <button onClick={sendMsg} disabled={!msg.trim()}
              style={{ width:40, height:40, borderRadius:12, background: msg.trim() ? `linear-gradient(135deg,${c.p},#9B8FFF)` : c.muted, border:"none", cursor: msg.trim() ? "pointer" : "not-allowed", display:"flex", alignItems:"center", justifyContent:"center", color:"#FFF", transition:"all 0.2s" }}>
              <Send size={18}/>
            </button>
          </div>
        </div>
      ) : (
        <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:16 }}>
          <div style={{ width:80, height:80, borderRadius:20, background:`${c.p}15`, display:"flex", alignItems:"center", justifyContent:"center" }}>
            <MessageCircle size={40} color={c.p} strokeWidth={1.5}/>
          </div>
          <div>
            <div style={{ color:c.text, fontSize:16, fontWeight:700, textAlign:"center" }}>Select a conversation</div>
            <div style={{ color:c.sub, fontSize:13, marginTop:6, textAlign:"center" }}>Choose from the list to start chatting</div>
          </div>
        </div>
      )}
    </div>
  );
}
