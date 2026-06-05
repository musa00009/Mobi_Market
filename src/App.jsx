import { useState, useEffect, useRef } from "react";

// Theme
import { T, globalStyles }   from "./theme/theme";
import * as api              from "./api";
import { INIT_CHATS }        from "./constants/chat";

// Auth / Onboarding screens
import SplashScreen          from "./pages/SplashScreen";
import LoginScreen           from "./pages/LoginScreen";
import VerifyScreen          from "./pages/VerifyScreen";

// Dashboards
import GuestPortal           from "./pages/guest/GuestPortal";
import SellerDashboard       from "./pages/seller/SellerDashboard";
import AdminDashboard        from "./pages/admin/AdminDashboard";
import BuyerPortal           from "./pages/buyer/BuyerPortal";

export default function MobiMarket() {
  // ── Global / auth state ──────────────────
  const [dark, setDark]       = useState(false);
  const [screen, setScreen]   = useState("splash");
  const [userMode, setMode]   = useState(null);
  const [currentUser, setCurrentUser] = useState(null); // full user object from DB

  // ── Products state (fetched from API) ────
  const [products, setProducts]   = useState([]);
  const [productsLoading, setPL]  = useState(false);

  // ── Wishlist (DB-backed per user) ────────
  const [wishlist, setWishlist]   = useState([]);

  // ── Verify screen state ──────────────────
  const [vStep, setVStep]     = useState(1);
  const [scanPct, setScanPct] = useState(0);
  const [scanning, setScan]   = useState(false);
  const [idDone, setIdDone]   = useState(false);
  const scanRef               = useRef(null);

  // ── Auth screen state ────────────────────
  const [authTab, setAuthTab] = useState("login");

  // ── Chat state (DB-backed per user) ───────
  const [chats, setChats]           = useState([]);
  const [activeChat, setActiveChat] = useState(null);

  const c = T(dark);

  /* ── Fetch products from API once entering the home screen ── */
  useEffect(() => {
    if (screen === "home") {
      setPL(true);
      api.getProducts()
        .then(data => setProducts(data))
        .catch(err => console.warn("Could not reach API, falling back to constants.", err))
        .finally(() => setPL(false));
    }
  }, [screen]);

  /* ── Load chats + wishlist from DB when user logs in ─────── */
  useEffect(() => {
    if (!currentUser?.email) { setChats([]); setWishlist([]); return; }
    api.getChats(currentUser.email)
      .then(data => setChats(data))
      .catch(err => console.warn('Could not load chats:', err));
    api.getWishlist(currentUser.email)
      .then(data => setWishlist(data))
      .catch(err => console.warn('Could not load wishlist:', err));
  }, [currentUser]);

  /* ── Toggle wishlist item (DB + local state) ────────────── */
  const toggleWish = async (productId) => {
    const has = wishlist.includes(productId);
    // always update local state immediately (works for guests too)
    setWishlist(prev => has ? prev.filter(i => i !== productId) : [...prev, productId]);
    // only sync to DB if logged in
    if (!currentUser?.email) return;
    try {
      if (has) await api.removeFromWishlist(currentUser.email, productId);
      else     await api.addToWishlist(currentUser.email, productId);
    } catch (err) {
      // revert on failure
      setWishlist(prev => has ? [...prev, productId] : prev.filter(i => i !== productId));
      console.warn('Wishlist sync failed:', err);
    }
  };

  /* ── Sync body background with theme ─────*/
  useEffect(() => {
    document.body.style.backgroundColor = c.bg;
  }, [c.bg]);

  /* ── Start face scan ─────────────────────*/
  const startScan = () => {
    setScan(true); setScanPct(0);
    let p = 0;
    scanRef.current = setInterval(() => {
      p += 1.1; setScanPct(Math.min(p, 100));
      if (p >= 100) { clearInterval(scanRef.current); setScan(false); setTimeout(() => setVStep(3), 600); }
    }, 45);
  };

  // Shared portal props
  const portalProps = { c, dark, setDark, userMode, setMode, setScreen, setAuthTab, globalStyles, currentUser, products, setProducts, chats, setChats, activeChat, setActiveChat, wishlist, toggleWish };

  /* ══════════════════════════════════════════
     SCREEN ROUTING
  ══════════════════════════════════════════ */

  if (screen === "splash") {
    return <SplashScreen c={c} dark={dark} setDark={setDark} setMode={setMode} setScreen={setScreen} globalStyles={globalStyles}/>;
  }

  if (screen === "login") {
    return <LoginScreen c={c} dark={dark} userMode={userMode} setScreen={setScreen} authTab={authTab} setAuthTab={setAuthTab} globalStyles={globalStyles} setCurrentUser={setCurrentUser}/>;
  }

  if (screen === "verify") {
    return (
      <VerifyScreen
        c={c}
        vStep={vStep} setVStep={setVStep}
        scanPct={scanPct}
        scanning={scanning}
        idDone={idDone} setIdDone={setIdDone}
        setScreen={setScreen}
        startScan={startScan}
        globalStyles={globalStyles}
      />
    );
  }

  /* ── Admin Portal ────────────────────────── */
  if (screen === "home" && userMode === "admin") {
    return <AdminDashboard {...portalProps}/>;
  }

  /* ── Seller Portal ───────────────────────── */
  if (screen === "home" && userMode === "seller") {
    return <SellerDashboard {...portalProps}/>;
  }

  /* ── Buyer Portal ────────────────────────── */
  if (screen === "home" && userMode === "buyer") {
    return <BuyerPortal {...portalProps}/>;
  }

  /* ── Guest / Regular User Portal ─────────── */
  if (screen === "home") {
    return <GuestPortal {...portalProps}/>;
  }

  return null;
}
