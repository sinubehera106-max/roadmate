import { useState, useEffect, useRef } from "react";

const T = {
  cream:"#F7F3EC", creamDark:"#EDE8DF", creamDeep:"#E2DBCF",
  green:"#1E5C3A", greenMid:"#2A7A4F", greenLight:"#3D9E68",
  greenPale:"#E8F5EE", greenBorder:"#B8DEC9",
  text:"#1A2E22", textMid:"#3D5247", textMuted:"#7A9186",
  white:"#FFFFFF", amber:"#D4860A", amberLight:"#F5A623",
  red:"#C0392B", shadow:"rgba(30,92,58,0.12)",
};

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400&family=Lato:wght@300;400;500;700&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  html{-webkit-text-size-adjust:100%;}
  body{background:${T.cream};color:${T.text};font-family:'Lato',sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden;}
  .serif{font-family:'Playfair Display',serif;}
  ::-webkit-scrollbar{width:4px;}
  ::-webkit-scrollbar-track{background:${T.creamDark};}
  ::-webkit-scrollbar-thumb{background:${T.greenMid};border-radius:3px;}

  @keyframes fadeUp{from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);}}
  @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
  @keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-6px);}}
  @keyframes ripple{0%{transform:scale(1);opacity:1;}100%{transform:scale(2.8);opacity:0;}}
  @keyframes sosPulse{0%,100%{box-shadow:0 0 0 0 rgba(192,57,43,.5);}70%{box-shadow:0 0 0 20px rgba(192,57,43,0);}}
  @keyframes dot3{0%,80%,100%{transform:scale(0);opacity:.3;}40%{transform:scale(1);opacity:1;}}
  @keyframes slideUp{from{transform:translateY(50px);opacity:0;}to{transform:translateY(0);opacity:1;}}
  @keyframes slideDown{from{transform:translateY(-10px);opacity:0;}to{transform:translateY(0);opacity:1;}}

  .fade-up{animation:fadeUp .55s ease both;}
  .fade-in{animation:fadeIn .4s ease both;}
  .slide-up{animation:slideUp .4s cubic-bezier(.22,1,.36,1) both;}
  .slide-down{animation:slideDown .3s ease both;}

  /* ── Buttons ── */
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;font-family:'Lato',sans-serif;font-weight:700;font-size:14px;border:none;cursor:pointer;transition:all .2s;border-radius:10px;padding:12px 22px;touch-action:manipulation;}
  .btn-green{background:linear-gradient(135deg,${T.green},${T.greenMid});color:#fff;box-shadow:0 4px 14px rgba(30,92,58,.25);}
  .btn-green:hover,.btn-green:active{transform:translateY(-1px);box-shadow:0 6px 20px rgba(30,92,58,.35);}
  .btn-outline{background:transparent;color:${T.green};border:1.5px solid ${T.green};padding:11px 21px;}
  .btn-outline:hover,.btn-outline:active{background:${T.greenPale};}
  .btn-red{background:${T.red};color:#fff;box-shadow:0 4px 14px rgba(192,57,43,.3);}
  .btn-red:active{transform:scale(.97);}

  /* ── Cards ── */
  .card{background:${T.white};border:1px solid ${T.creamDeep};border-radius:16px;transition:all .25s;box-shadow:0 2px 12px ${T.shadow};}
  .card:hover{box-shadow:0 8px 30px rgba(30,92,58,.14);transform:translateY(-2px);border-color:${T.greenBorder};}

  /* ── Badge ── */
  .badge{display:inline-flex;align-items:center;gap:5px;background:${T.greenPale};border:1px solid ${T.greenBorder};color:${T.green};font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;padding:4px 11px;border-radius:100px;}

  /* ── Input ── */
  .inp{width:100%;background:${T.cream};border:1.5px solid ${T.creamDeep};border-radius:10px;padding:13px 15px;color:${T.text};font-family:'Lato',sans-serif;font-size:16px;outline:none;transition:border-color .2s;-webkit-appearance:none;}
  .inp:focus{border-color:${T.greenMid};background:${T.white};}
  .inp::placeholder{color:${T.textMuted};}

  /* ── Nav ── */
  .nav-btn{background:none;border:none;cursor:pointer;font-family:'Lato',sans-serif;font-size:14px;font-weight:500;color:${T.textMid};padding:8px 12px;border-radius:8px;transition:all .18s;white-space:nowrap;touch-action:manipulation;}
  .nav-btn:hover{background:${T.greenPale};color:${T.green};}
  .nav-btn.active{background:${T.greenPale};color:${T.green};font-weight:700;}

  /* ── Mobile bottom nav item ── */
  .mob-nav{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 12px;border:none;background:none;cursor:pointer;touch-action:manipulation;transition:all .18s;border-radius:10px;flex:1;font-family:'Lato',sans-serif;}
  .mob-nav span{font-size:10px;font-weight:600;color:${T.textMuted};letter-spacing:.03em;}
  .mob-nav.active span{color:${T.green};}
  .mob-nav.active{background:${T.greenPale};}

  /* ── Chat bubbles ── */
  .bubble-user{background:linear-gradient(135deg,${T.green},${T.greenMid});color:#fff;padding:10px 14px;border-radius:16px 16px 4px 16px;font-size:14px;max-width:78%;margin-left:auto;line-height:1.55;}
  .bubble-ai{background:${T.white};border:1px solid ${T.creamDeep};color:${T.text};padding:10px 14px;border-radius:16px 16px 16px 4px;font-size:14px;max-width:88%;line-height:1.55;box-shadow:0 2px 8px ${T.shadow};}

  /* ── Forum post ── */
  .post{background:${T.white};border:1px solid ${T.creamDeep};border-radius:14px;padding:16px;cursor:pointer;transition:all .2s;}
  .post:hover,.post:active{border-color:${T.greenBorder};box-shadow:0 4px 18px ${T.shadow};}

  /* ── Map ── */
  .map-wrap{background:${T.creamDark};border:1px solid ${T.creamDeep};border-radius:16px;position:relative;overflow:hidden;}

  /* ── Mechanic card ── */
  .mcard{background:${T.white};border:1px solid ${T.creamDeep};border-radius:14px;padding:18px;transition:all .22s;}
  .mcard:hover{border-color:${T.greenBorder};box-shadow:0 6px 22px ${T.shadow};}

  /* ── Parts card ── */
  .pcard{background:${T.white};border:1px solid ${T.creamDeep};border-radius:14px;overflow:hidden;cursor:pointer;transition:all .22s;}
  .pcard:hover,.pcard:active{border-color:${T.greenBorder};box-shadow:0 8px 28px ${T.shadow};transform:translateY(-2px);}

  /* ── Progress ── */
  .prog-bar{height:5px;background:${T.creamDeep};border-radius:3px;overflow:hidden;}
  .prog-fill{height:100%;background:linear-gradient(90deg,${T.green},${T.greenLight});border-radius:3px;transition:width .6s ease;}

  /* ── Avatar ── */
  .avatar{border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;flex-shrink:0;}

  /* ── Online dot ── */
  .online{width:8px;height:8px;border-radius:50%;background:${T.greenLight};box-shadow:0 0 6px ${T.greenLight};display:inline-block;}

  /* ── SOS ── */
  .sos-circle{width:110px;height:110px;border-radius:50%;background:linear-gradient(135deg,#E74C3C,${T.red});border:none;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;animation:sosPulse 2s infinite;position:relative;color:#fff;touch-action:manipulation;}

  /* ── Toast ── */
  .toast{position:fixed;bottom:80px;left:50%;transform:translateX(-50%);z-index:9999;background:${T.white};border:1.5px solid ${T.greenBorder};border-radius:14px;padding:13px 20px;display:flex;align-items:center;gap:10px;box-shadow:0 8px 32px rgba(30,92,58,.2);animation:slideUp .4s cubic-bezier(.22,1,.36,1);white-space:nowrap;max-width:90vw;}

  /* ── Responsive grid helpers ── */
  .grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;}
  .grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;}
  .grid-2{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;}
  .grid-map{display:grid;grid-template-columns:1fr 320px;gap:18px;}

  /* ── Page wrapper ── */
  .page{max-width:1200px;margin:0 auto;padding:80px 20px 100px;}

  /* ── Hero layout ── */
  .hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center;padding:72px 0 56px;}

  /* ── Hamburger menu ── */
  .mobile-menu{display:none;position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:500;backdrop-filter:blur(4px);}
  .mobile-menu.open{display:flex;}
  .menu-panel{background:${T.white};width:80%;max-width:300px;height:100%;padding:24px 20px;display:flex;flex-direction:column;gap:6px;overflow-y:auto;animation:slideDown .3s ease;}
  .menu-item{background:none;border:none;cursor:pointer;font-family:'Lato',sans-serif;font-size:16px;font-weight:500;color:${T.textMid};padding:13px 16px;border-radius:12px;text-align:left;width:100%;transition:all .18s;touch-action:manipulation;}
  .menu-item:hover,.menu-item:active,.menu-item.active{background:${T.greenPale};color:${T.green};font-weight:700;}

  /* ── Tag filter pills ── */
  .tag-scroll{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none;-webkit-overflow-scrolling:touch;}
  .tag-scroll::-webkit-scrollbar{display:none;}
  .tag-pill{flex-shrink:0;background:${T.white};border:1.5px solid ${T.creamDeep};color:${T.textMid};padding:7px 14px;border-radius:100px;cursor:pointer;font-size:13px;font-family:'Lato',sans-serif;font-weight:500;transition:all .18s;touch-action:manipulation;}
  .tag-pill.active{background:${T.greenPale};border-color:${T.green};color:${T.green};font-weight:700;}

  /* ── Responsive breakpoints ── */
 
  @media(max-width:900px){
    .hero-grid{grid-template-columns:1fr;gap:32px;padding:48px 0 40px;}
    .hero-card{display:none;}
    .grid-4{grid-template-columns:repeat(2,1fr);}
    .grid-3{grid-template-columns:repeat(2,1fr);}
    .grid-map{grid-template-columns:1fr;}
    .desktop-nav{display:none!important;}
    .desktop-sos{display:none!important;}
    .mob-bar{display:flex!important;}
    .hamburger{display:flex!important;}
    .page{padding:20px 16px 100px;}
  }
     @media(max-width:900px){
.desktop-nav{display:none!important;}
.desktop-sos{display:none!important;}
.mob-bar{display:flex!important;}
.hamburger{display:flex!important;}
}

@media(min-width:901px){
.mob-bar{display:none!important;}
.hamburger{display:none!important;}
}
  @media(max-width:600px){
    .grid-4{grid-template-columns:repeat(2,1fr);gap:10px;}
    .grid-3{grid-template-columns:1fr;}
    .grid-2{grid-template-columns:1fr;}
    .hero-grid{padding:32px 0 28px;}
    .stats-grid{grid-template-columns:repeat(2,1fr)!important;}
    .mechanic-grid{grid-template-columns:1fr!important;}
    .parts-grid{grid-template-columns:repeat(2,1fr)!important;}
    .tow-grid{grid-template-columns:1fr!important;}
    .community-grid{grid-template-columns:1fr;}
    .conclusion-grid{grid-template-columns:1fr!important;}
    .chat-quick{grid-template-columns:1fr!important;}
  }

  /* ── Bottom nav (mobile only) ── */
  .mob-bar{display:none;position:fixed;bottom:0;left:0;right:0;background:${T.white};border-top:1px solid ${T.creamDeep};padding:6px 4px;z-index:300;box-shadow:0 -4px 20px rgba(30,92,58,.08);}

  /* ── Hamburger button ── */
  .hamburger{display:none;background:none;border:none;cursor:pointer;flex-direction:column;gap:5px;padding:8px;touch-action:manipulation;}
  .hamburger span{display:block;width:22px;height:2px;background:${T.green};border-radius:2px;transition:all .2s;}
`;

/* ─── HELPERS ─── */
function Logo({ size = 26 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="10" fill={T.green} />
        <path d="M8 28 L14 12 L20 22 L26 12 L32 28" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="14" cy="12" r="2.2" fill="#fff" opacity=".65" />
        <circle cx="26" cy="12" r="2.2" fill="#fff" opacity=".65" />
      </svg>
      <span style={{ fontFamily: "'Playfair Display',serif", fontWeight: 800, fontSize: size * 0.72, color: T.green, letterSpacing: "-.01em" }}>roadmate</span>
    </div>
  );
}

function Ic({ n, s = 18, c = "currentColor" }) {
  const p = {
    map: "M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6zm6-3v15m6-12v15",
    wrench: "M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z",
    bot: "M9 11a1 1 0 100 2 1 1 0 000-2zm6 0a1 1 0 100 2 1 1 0 000-2zM5 7a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2H7a2 2 0 01-2-2V7zm7-5a2 2 0 012 2v1H10V4a2 2 0 012-2z",
    users: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zm14 10v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
    pkg: "M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16zM3.27 6.96L12 12.01l8.73-5.05M12 22.08V12",
    bell: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0",
    truck: "M1 3h15v13H1V3zm15 5h4l3 3v5h-7V8zM5.5 18.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zm13 0a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
    send: "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z",
    heart: "M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z",
    msg: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z",
    check: "M20 6L9 17l-5-5",
    shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
    zap: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
    plus: "M12 5v14M5 12h14",
    home: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 22V12h6v10",
    sos: "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01",
    x: "M18 6L6 18M6 6l12 12",
    menu: "M3 12h18M3 6h18M3 18h18",
  };
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={p[n]} />
    </svg>
  );
}

/* ─── DATA ─── */
const shops = [
  { id: 1, name: "AutoFix Pro", dist: "0.8 km", rating: 4.8, open: true, x: 37, y: 40 },
  { id: 2, name: "QuickServe Garage", dist: "1.4 km", rating: 4.5, open: true, x: 63, y: 27 },
  { id: 3, name: "SpeedWheels", dist: "2.1 km", rating: 4.3, open: false, x: 73, y: 62 },
  { id: 4, name: "Moto Masters", dist: "2.7 km", rating: 4.6, open: true, x: 24, y: 67 },
];
const mechanics = [
  { id: 1, name: "Raj Mehta", spec: "Engine & Transmission", rating: 4.9, rev: 312, eta: "8 min", init: "RM", bg: T.green, avail: true },
  { id: 2, name: "Priya Sharma", spec: "Electrical & AC", rating: 4.8, rev: 201, eta: "12 min", init: "PS", bg: "#7A5500", avail: true },
  { id: 3, name: "Arjun Das", spec: "Tyres & Brakes", rating: 4.7, rev: 178, eta: "15 min", init: "AD", bg: T.red, avail: false },
];
const posts = [
  { id: 1, title: "My Honda City stalls at traffic lights — any idea why?", author: "Vikram K.", time: "2h ago", replies: 14, likes: 28, tag: "Engine", av: "VK", clr: T.amber },
  { id: 2, title: "Best budget tyre brands for Bangalore roads?", author: "Meera R.", time: "5h ago", replies: 31, likes: 67, tag: "Tyres", av: "MR", clr: T.green },
  { id: 3, title: "AC not cooling properly after long highway drive", author: "Suresh P.", time: "1d ago", replies: 9, likes: 15, tag: "AC/Electrical", av: "SP", clr: "#3A4A7A" },
];
const parts = [
  { id: 1, name: "Bosch Wiper Blades", price: "₹649", compat: "Universal Fit", badge: "Top Seller", em: "🪟", clr: T.green },
  { id: 2, name: "Castrol 5W-40 Oil", price: "₹1,299", compat: "Petrol Engines", badge: "Authentic", em: "🛢️", clr: "#7A5500" },
  { id: 3, name: "Front Brake Pad Set", price: "₹899", compat: "Maruti, Honda", badge: "OEM Grade", em: "🛞", clr: "#1A3A7A" },
  { id: 4, name: "Air Filter Alto/WagonR", price: "₹399", compat: "Alto K10, WagonR", badge: "Genuine", em: "🔧", clr: T.red },
];
const initChat = [
  { role: "ai", text: "Hello! I'm RoadMate AI 🚗\nDescribe your vehicle issue and I'll diagnose it with cost estimates instantly." },
  { role: "user", text: "My car makes a knocking sound from the engine when I accelerate." },
  { role: "ai", text: "Engine knocking on acceleration usually indicates:\n• Low octane fuel (pinging/detonation)\n• Worn or fouled spark plugs\n• Low engine oil pressure\n• Carbon deposits on pistons\n\nEstimated repair cost: ₹800 – ₹3,500\nWant me to find a certified mechanic near you?" },
];

const PAGES = ["Home", "Repair Finder", "Mechanic", "AI Chat", "Community", "Parts", "SOS"];
const MOB_NAV = [
  { label: "Home", icon: "home", page: "Home" },
  { label: "Find Shop", icon: "map", page: "Repair Finder" },
  { label: "AI Chat", icon: "bot", page: "AI Chat" },
  { label: "Community", icon: "users", page: "Community" },
  { label: "SOS", icon: "sos", page: "SOS" },
];

/* ─── NAVBAR ─── */

function Navbar({ page, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header
        style={{
          background: "rgba(247,243,236,.97)",
          backdropFilter: "blur(10px)",
          borderBottom: `1px solid ${T.creamDeep}`,
          position: "sticky",
          top: 0,
          zIndex: 400,
        }}
      >
        <nav
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 20px",
            height: 60,
            display: "flex",
            alignItems: "center",
          }}
        >
          <Logo size={26} />

          {/* DESKTOP NAV (old layout) */}
          <div
            className="desktop-nav"
            style={{
              display: "flex",
              gap: 10,
              marginLeft: 30,
              flex: 1,
            }}
          >
            {["Home","Repair Finder","Mechanic","AI Chat","Community","Parts"].map(
              (l) => (
                <button
                  key={l}
                  className={`nav-btn${page === l ? " active" : ""}`}
                  onClick={() => setPage(l)}
                >
                  {l}
                </button>
              )
            )}
          </div>

          {/* DESKTOP SOS */}
          <button
            className="btn btn-red desktop-sos"
            onClick={() => setPage("SOS")}
          >
            SOS
          </button>

          {/* MOBILE HAMBURGER */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen(true)}
            aria-label="Menu"
          >
            <span />
            <span />
            <span />
          </button>
        </nav>
      </header>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="mobile-menu open" onClick={() => setMenuOpen(false)}>
          <div className="menu-panel" onClick={(e) => e.stopPropagation()}>
            {PAGES.map((l) => (
              <button
                key={l}
                className={`menu-item${page === l ? " active" : ""}`}
                onClick={() => {
                  setPage(l);
                  setMenuOpen(false);
                }}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* MOBILE BOTTOM NAV */}
      <nav className="mob-bar">
        {MOB_NAV.map((n) => (
          <button
            key={n.page}
            className={`mob-nav${page === n.page ? " active" : ""}`}
            onClick={() => setPage(n.page)}
          >
            <Ic
              n={n.icon}
              s={22}
              c={page === n.page ? T.green : T.textMuted}
            />
            <span>{n.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
/* ─── HOME ─── */
function Home({ setPage }) {
  const feats = [
    { ic: "map", label: "Repair Finder", desc: "GPS shop locator", page: "Repair Finder", clr: T.green },
    { ic: "wrench", label: "Mechanic On-Demand", desc: "Certified pros, real-time", page: "Mechanic", clr: "#7A5500" },
    { ic: "bot", label: "AI Diagnostics", desc: "24/7 AI + cost estimates", page: "AI Chat", clr: "#1A3A7A" },
    { ic: "users", label: "Community Forum", desc: "Ask owners & experts", page: "Community", clr: "#4A1A7A" },
    { ic: "pkg", label: "Spare Parts", desc: "Authentic marketplace", page: "Parts", clr: "#7A1A1A" },
    { ic: "truck", label: "Towing Service", desc: "One-tap fast dispatch", page: "Mechanic", clr: "#7A4A1A" },
    { ic: "bell", label: "Service Reminders", desc: "Automated alerts", page: "Parts", clr: "#1A6A6A" },
    { ic: "shield", label: "Emergency SOS", desc: "Instant roadside help", page: "SOS", clr: T.red },
  ];
  return (
    <div className="page">
      {/* Hero */}
      <div className="hero-grid">
        <div className="fade-up">
          <div className="badge" style={{ marginBottom: 18 }}><span className="online" /> Smart Roadside Assistance</div>
          <h1 className="serif" style={{ fontSize: "clamp(32px,5.5vw,58px)", fontWeight: 800, lineHeight: 1.13, marginBottom: 18, color: T.text }}>
            Find Help.<br />
            <span style={{ color: T.green }}>Fix Faster.</span><br />
            Drive Smarter.
          </h1>
          <p style={{ fontSize: "clamp(15px,2vw,17px)", color: T.textMid, lineHeight: 1.75, marginBottom: 28, maxWidth: 460 }}>
            One platform connecting vehicle owners, certified mechanics, and automotive experts. Emergencies, maintenance, expert advice — seamlessly unified.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button className="btn btn-green" style={{ fontSize: 15, padding: "13px 24px" }} onClick={() => setPage("Repair Finder")}>
              <Ic n="map" s={17} c="#fff" /> Find Repair Shop
            </button>
            <button className="btn btn-outline" style={{ fontSize: 15, padding: "13px 24px" }} onClick={() => setPage("AI Chat")}>
              <Ic n="bot" s={17} c={T.green} /> Try AI Chat
            </button>
          </div>
        </div>
        {/* Hero card — hidden on mobile via CSS */}
        <div className="hero-card fade-up" style={{ animationDelay: ".15s" }}>
          <div style={{ background: `linear-gradient(135deg,${T.green},${T.greenMid})`, borderRadius: 22, padding: 32, position: "relative", overflow: "hidden", minHeight: 280, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
            <div style={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,.07)" }} />
            <div style={{ fontSize: 72, textAlign: "center", animation: "float 3s ease-in-out infinite", marginBottom: 16 }}>🚗</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {["GPS Tracking", "AI Powered", "Verified Pros", "24/7 Support"].map(t => (
                <div key={t} style={{ background: "rgba(255,255,255,.15)", borderRadius: 10, padding: "8px 10px", color: "#fff", fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                  <Ic n="check" s={12} c="#fff" /> {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 48 }}>
        {[["10K+", "Repair Shops"], ["5K+", "Mechanics"], ["24/7", "AI Support"], ["50K+", "Drivers"]].map(([v, l]) => (
          <div key={l} className="card" style={{ padding: "18px 12px", textAlign: "center" }}>
            <div className="serif" style={{ fontSize: "clamp(22px,3vw,30px)", fontWeight: 800, color: T.green, marginBottom: 4 }}>{v}</div>
            <div style={{ fontSize: 12, color: T.textMuted }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Features */}
      <h2 className="serif" style={{ fontSize: "clamp(20px,3vw,26px)", fontWeight: 700, marginBottom: 6, color: T.text }}>
        Everything You Need, <span style={{ color: T.green }}>One Platform</span>
      </h2>
      <p style={{ color: T.textMuted, marginBottom: 20, fontSize: 14 }}>From emergencies to routine maintenance — RoadMate covers every mile.</p>
      <div className="grid-4" style={{ marginBottom: 48 }}>
        {feats.map((f, i) => (
          <div key={f.label} className="card fade-up" style={{ padding: 18, cursor: "pointer", animationDelay: `${i * .05}s` }} onClick={() => setPage(f.page)}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: `${f.clr}18`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
              <Ic n={f.ic} s={20} c={f.clr} />
            </div>
            <div className="serif" style={{ fontWeight: 700, fontSize: 14, marginBottom: 5, color: T.text }}>{f.label}</div>
            <div style={{ fontSize: 12, color: T.textMuted, lineHeight: 1.5 }}>{f.desc}</div>
          </div>
        ))}
      </div>

      {/* Community */}
      <h2 className="serif" style={{ fontSize: "clamp(20px,3vw,26px)", fontWeight: 700, marginBottom: 20, color: T.text }}>The RoadMate Community</h2>
      <div className="grid-4" style={{ marginBottom: 48 }}>
        {[
          { em: "🚗", role: "Vehicle Owners", desc: "Find repairs, call mechanics, get advice instantly." },
          { em: "🔧", role: "Mechanics & Providers", desc: "Expand your reach and grow your customer base." },
          { em: "🏆", role: "Automobile Experts", desc: "Share verified insights with a targeted community." },
          { em: "📦", role: "Spare Parts Sellers", desc: "Sell authentic parts to verified buyers directly." },
        ].map(u => (
          <div key={u.role} className="card" style={{ padding: 18 }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>{u.em}</div>
            <div className="serif" style={{ fontWeight: 700, fontSize: 14, marginBottom: 6, color: T.text }}>{u.role}</div>
            <div style={{ fontSize: 12, color: T.textMuted, lineHeight: 1.55 }}>{u.desc}</div>
          </div>
        ))}
      </div>

      {/* Conclusion banner */}
      <div className="conclusion-grid" style={{ background: `linear-gradient(135deg,${T.green},${T.greenMid})`, borderRadius: 20, padding: "32px 28px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, alignItems: "center" }}>
        <div>
          <h3 className="serif" style={{ fontSize: "clamp(18px,2.5vw,24px)", fontWeight: 800, color: "#fff", marginBottom: 10 }}>Drive with Confidence</h3>
          <p style={{ color: "rgba(255,255,255,.82)", fontSize: 14, lineHeight: 1.7 }}>RoadMate transforms the vehicle ownership experience, making it safer, smarter, and stress-free for everyone on the road.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {["Unmatched Convenience", "Reliable Expertise", "Empowered Community", "Future-Proof Driving"].map(l => (
            <div key={l} style={{ background: "rgba(255,255,255,.15)", borderRadius: 10, padding: "10px 12px", color: "#fff", fontSize: 12, fontWeight: 600, display: "flex", alignItems: "flex-start", gap: 6, lineHeight: 1.4 }}>
              <Ic n="check" s={13} c="#fff" /> {l}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── REPAIR FINDER ─── */
function RepairFinder() {
  const [sel, setSel] = useState(null);
  const gridH = [13, 26, 39, 52, 65, 78], gridV = [14, 28, 42, 56, 70, 84];
  return (
    <div className="page">
      <div className="badge" style={{ marginBottom: 12 }}><Ic n="map" s={12} c={T.green} /> GPS Powered</div>
      <h2 className="serif" style={{ fontSize: "clamp(22px,3.5vw,30px)", fontWeight: 800, marginBottom: 6, color: T.text }}>Nearest Repair Shops</h2>
      <p style={{ color: T.textMuted, marginBottom: 20, fontSize: 14 }}>Verified shops with ratings near your current location</p>

      <div className="grid-map">
        {/* Map */}
        <div className="map-wrap" style={{ height: "clamp(260px,45vw,440px)" }}>
          {gridH.map(y => <div key={y} style={{ position: "absolute", top: `${y}%`, left: 0, right: 0, height: 1, background: T.creamDeep }} />)}
          {gridV.map(x => <div key={x} style={{ position: "absolute", left: `${x}%`, top: 0, bottom: 0, width: 1, background: T.creamDeep }} />)}
          <div style={{ position: "absolute", top: "48%", left: 0, right: 0, height: 7, background: T.creamDeep, borderRadius: 4, opacity: .8 }} />
          <div style={{ position: "absolute", left: "48%", top: 0, bottom: 0, width: 7, background: T.creamDeep, borderRadius: 4, opacity: .8 }} />
          <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", zIndex: 10 }}>
            <div style={{ width: 18, height: 18, borderRadius: "50%", background: T.amber, border: "3px solid #fff", boxShadow: `0 0 16px ${T.amber}99` }} />
            <div style={{ position: "absolute", inset: -8, borderRadius: "50%", border: `2px solid ${T.amber}55`, animation: "ripple 2s infinite" }} />
          </div>
          {shops.map(s => (
            <div key={s.id} onClick={() => setSel(s)} style={{ position: "absolute", left: `${s.x}%`, top: `${s.y}%`, transform: "translate(-50%,-100%)", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", zIndex: 5 }}>
              <div style={{ background: sel?.id === s.id ? T.green : T.white, border: `2px solid ${s.open ? T.green : T.textMuted}`, borderRadius: 8, padding: "4px 8px", fontSize: 10, fontWeight: 700, color: sel?.id === s.id ? "#fff" : T.text, whiteSpace: "nowrap", boxShadow: `0 2px 8px ${T.shadow}`, marginBottom: 2 }}>
                {s.name}
              </div>
              <div style={{ fontSize: 16 }}>{s.open ? "📍" : "📌"}</div>
            </div>
          ))}
          <div style={{ position: "absolute", bottom: 10, left: 10, background: T.white, border: `1px solid ${T.creamDeep}`, borderRadius: 8, padding: "6px 12px", fontSize: 11, color: T.textMid, boxShadow: `0 2px 8px ${T.shadow}` }}>
            📍 Bengaluru, KA
          </div>
        </div>

        {/* Shop list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <input className="inp" placeholder="🔍 Search repair shops..." style={{ background: T.white }} />
          {shops.map(s => (
            <div key={s.id} onClick={() => setSel(s)} style={{ background: T.white, border: `1.5px solid ${sel?.id === s.id ? T.green : T.creamDeep}`, borderRadius: 13, padding: "13px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, transition: "all .2s" }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: s.open ? T.greenPale : T.creamDark, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Ic n="wrench" s={17} c={s.open ? T.green : T.textMuted} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: 700, fontSize: 14, color: T.text }}>{s.name}</span>
                  <span style={{ fontSize: 11, color: s.open ? T.greenLight : T.textMuted, fontWeight: 700 }}>{s.open ? "Open" : "Closed"}</span>
                </div>
                <div style={{ display: "flex", gap: 10, marginTop: 3 }}>
                  <span style={{ fontSize: 12, color: T.textMuted }}>{s.dist}</span>
                  <span style={{ fontSize: 12, color: T.amber }}>★ {s.rating}</span>
                </div>
              </div>
            </div>
          ))}
          {sel && (
            <div className="slide-up" style={{ background: T.greenPale, border: `1.5px solid ${T.greenBorder}`, borderRadius: 13, padding: 16 }}>
              <div className="serif" style={{ fontWeight: 700, fontSize: 16, marginBottom: 4, color: T.green }}>{sel.name}</div>
              <div style={{ fontSize: 13, color: T.textMid, marginBottom: 14 }}>⭐ {sel.rating} · {sel.dist} · {sel.open ? "Open now" : "Closed"}</div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn btn-green" style={{ flex: 1, padding: "10px" }}>Get Directions</button>
                <button className="btn btn-outline" style={{ flex: 1, padding: "10px" }}>Call Shop</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── MECHANIC ─── */
function Mechanic({ showToast }) {
  const [booked, setBooked] = useState(null);
  return (
    <div className="page">
      <div className="badge" style={{ marginBottom: 12 }}><Ic n="wrench" s={12} c={T.green} /> On-Demand</div>
      <h2 className="serif" style={{ fontSize: "clamp(22px,3.5vw,30px)", fontWeight: 800, marginBottom: 6, color: T.text }}>Mechanic On-Demand</h2>
      <p style={{ color: T.textMuted, marginBottom: 24, fontSize: 14 }}>Certified mechanics near you — real-time tracking & secure payments</p>

      <div className="mechanic-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 28 }}>
        {mechanics.map(m => (
          <div key={m.id} className="mcard">
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div className="avatar" style={{ width: 48, height: 48, background: `${m.bg}22`, color: m.bg, fontSize: 16 }}>{m.init}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="serif" style={{ fontWeight: 700, fontSize: 15, color: T.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.name}</div>
                <div style={{ fontSize: 11, color: T.textMuted }}>{m.spec}</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: m.avail ? T.greenLight : T.textMuted, fontWeight: 700, marginBottom: 12 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: m.avail ? T.greenLight : T.textMuted, boxShadow: m.avail ? `0 0 6px ${T.greenLight}` : "none" }} />
              {m.avail ? "Online" : "Busy"}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 }}>
              <div style={{ background: T.cream, borderRadius: 9, padding: "9px", textAlign: "center" }}>
                <div style={{ color: T.amber, fontWeight: 800, fontSize: 14 }}>★ {m.rating}</div>
                <div style={{ fontSize: 10, color: T.textMuted }}>{m.rev} reviews</div>
              </div>
              <div style={{ background: T.cream, borderRadius: 9, padding: "9px", textAlign: "center" }}>
                <div style={{ color: T.green, fontWeight: 800, fontSize: 14 }}>{m.eta}</div>
                <div style={{ fontSize: 10, color: T.textMuted }}>ETA</div>
              </div>
            </div>
            <button className={`btn ${m.avail ? "btn-green" : "btn-outline"}`}
              style={{ width: "100%", padding: "10px", opacity: m.avail ? 1 : .55, cursor: m.avail ? "pointer" : "not-allowed" }}
              onClick={() => { if (m.avail) { setBooked(m); showToast(`✅ Booking confirmed with ${m.name}!`); } }}>
              {m.avail ? "Book Now" : "Unavailable"}
            </button>
          </div>
        ))}
      </div>

      {booked && (
        <div className="slide-up" style={{ background: T.greenPale, border: `1.5px solid ${T.greenBorder}`, borderRadius: 16, padding: 20, marginBottom: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: T.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Ic n="check" s={18} c="#fff" />
            </div>
            <div>
              <div className="serif" style={{ fontWeight: 700, fontSize: 16, color: T.green }}>Confirmed — {booked.name}</div>
              <div style={{ fontSize: 13, color: T.textMid }}>Arriving in {booked.eta} · Tracking active</div>
            </div>
          </div>
          <div className="prog-bar"><div className="prog-fill" style={{ width: "38%" }} /></div>
          <div style={{ fontSize: 12, color: T.textMuted, marginTop: 6 }}>Mechanic on the way… 38% completed</div>
        </div>
      )}

      <h3 className="serif" style={{ fontSize: 20, fontWeight: 700, marginBottom: 14, color: T.text }}>Towing Services</h3>
      <div className="tow-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {[{ name: "Standard Tow", time: "20–30 min", price: "₹599 base", ic: "truck" }, { name: "Emergency Flatbed", time: "15 min", price: "₹899 base", ic: "zap" }].map(t => (
          <div key={t.name} className="card" style={{ padding: 18, display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ width: 46, height: 46, borderRadius: 12, background: `${T.amber}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Ic n={t.ic} s={22} c={T.amber} />
            </div>
            <div style={{ flex: 1 }}>
              <div className="serif" style={{ fontWeight: 700, fontSize: 14, color: T.text }}>{t.name}</div>
              <div style={{ fontSize: 12, color: T.textMuted }}>{t.time} · {t.price}</div>
            </div>
            <button className="btn btn-outline" style={{ padding: "8px 14px", fontSize: 13, flexShrink: 0 }} onClick={() => showToast(`🚛 ${t.name} booked!`)}>Book</button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── AI CHAT ─── */
function AIChat() {
  const [msgs, setMsgs] = useState(initChat);
  const [inp, setInp] = useState("");
  const [busy, setBusy] = useState(false);
  const bottom = useRef(null);

  const send = async () => {
    if (!inp.trim()) return;
    const uMsg = { role: "user", text: inp };
    setMsgs(m => [...m, uMsg]); setInp(""); setBusy(true);
    try {
      const history = [...msgs, uMsg].map(m => ({ role: m.role === "ai" ? "assistant" : "user", content: m.text }));
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, system: "You are RoadMate AI, a warm vehicle diagnostics assistant for Indian roads. Diagnose problems, estimate costs in ₹ INR, suggest next steps. Keep responses concise with bullet points where helpful. Prioritize safety.", messages: history }),
      });
      const data = await res.json();
      const txt = data.content?.map(b => b.text || "").join("") || "Connection issue. Please try again.";
      setMsgs(m => [...m, { role: "ai", text: txt }]);
    } catch { setMsgs(m => [...m, { role: "ai", text: "Connection error. Please check your network." }]); }
    setBusy(false);
  };

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, busy]);

  return (
    <div className="page" style={{ paddingBottom: 110 }}>
      <div className="badge" style={{ marginBottom: 12 }}><Ic n="bot" s={12} c={T.green} /> AI Powered</div>
      <h2 className="serif" style={{ fontSize: "clamp(22px,3.5vw,30px)", fontWeight: 800, marginBottom: 6, color: T.text }}>AI Diagnostics Chat</h2>
      <p style={{ color: T.textMuted, marginBottom: 20, fontSize: 14 }}>24/7 vehicle support · Cost estimates · Expert guidance</p>

      <div style={{ background: T.white, border: `1px solid ${T.creamDeep}`, borderRadius: 18, overflow: "hidden", boxShadow: `0 4px 24px ${T.shadow}` }}>
        {/* Header */}
        <div style={{ padding: "14px 18px", borderBottom: `1px solid ${T.creamDeep}`, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 42, height: 42, borderRadius: "50%", background: T.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Ic n="bot" s={20} c="#fff" />
          </div>
          <div>
            <div className="serif" style={{ fontWeight: 700, fontSize: 15, color: T.text }}>RoadMate AI</div>
            <div style={{ fontSize: 12, color: T.greenLight, display: "flex", alignItems: "center", gap: 5 }}>
              <span className="online" style={{ width: 7, height: 7 }} /> Online always
            </div>
          </div>
          <div style={{ marginLeft: "auto" }}><div className="badge"><Ic n="shield" s={10} c={T.green} /> Verified</div></div>
        </div>

        {/* Messages */}
        <div style={{ height: "clamp(280px,45vh,400px)", overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 12, background: T.cream }}>
          {msgs.map((m, i) => (
            <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
              {m.role === "ai" && <div style={{ width: 28, height: 28, borderRadius: "50%", background: T.green, display: "flex", alignItems: "center", justifyContent: "center", marginRight: 7, flexShrink: 0, marginTop: 2 }}><Ic n="bot" s={13} c="#fff" /></div>}
              <div className={m.role === "user" ? "bubble-user" : "bubble-ai"} style={{ whiteSpace: "pre-line" }}>{m.text}</div>
            </div>
          ))}
          {busy && (
            <div style={{ display: "flex", gap: 5, padding: "11px 13px", background: T.white, border: `1px solid ${T.creamDeep}`, borderRadius: "14px 14px 14px 4px", width: "fit-content" }}>
              {[0, .2, .4].map((d, i) => <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: T.green, animation: `dot3 1.3s ${d}s ease-in-out infinite` }} />)}
            </div>
          )}
          <div ref={bottom} />
        </div>

        {/* Input */}
        <div style={{ padding: "12px 14px", borderTop: `1px solid ${T.creamDeep}`, background: T.white, display: "flex", gap: 8 }}>
          <input className="inp" value={inp} onChange={e => setInp(e.target.value)}
            onKeyDown={e => e.key === "Enter" && send()}
            placeholder="Describe your vehicle issue…"
            style={{ background: T.cream, fontSize: 16 }} />
          <button onClick={send} className="btn btn-green" style={{ padding: "11px 16px", flexShrink: 0 }}>
            <Ic n="send" s={16} c="#fff" />
          </button>
        </div>
      </div>

      {/* Quick prompts */}
      <div className="chat-quick" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 14 }}>
        {["Engine knocking sound", "AC not cooling", "Battery draining fast", "Check engine light on"].map(q => (
          <button key={q} onClick={() => setInp(q)}
            style={{ background: T.white, border: `1px solid ${T.creamDeep}`, color: T.textMid, padding: "11px 13px", borderRadius: 10, cursor: "pointer", fontSize: 13, textAlign: "left", fontFamily: "'Lato',sans-serif", transition: "all .2s", display: "flex", alignItems: "center", gap: 7 }}
            onMouseOver={e => { e.currentTarget.style.borderColor = T.greenBorder; e.currentTarget.style.color = T.green; }}
            onMouseOut={e => { e.currentTarget.style.borderColor = T.creamDeep; e.currentTarget.style.color = T.textMid; }}>
            <Ic n="msg" s={13} c={T.green} /> {q}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── COMMUNITY ─── */
function Community({ showToast }) {
  const [liked, setLiked] = useState({});
  const [tag, setTag] = useState("All");
  return (
    <div className="page">
      <div className="badge" style={{ marginBottom: 12 }}><Ic n="users" s={12} c={T.green} /> Community</div>
      <h2 className="serif" style={{ fontSize: "clamp(22px,3.5vw,30px)", fontWeight: 800, marginBottom: 6, color: T.text }}>Community & Expert Forum</h2>
      <p style={{ color: T.textMuted, marginBottom: 20, fontSize: 14 }}>Ask questions · Get verified answers from owners, mechanics & experts</p>

      {/* Scrollable tag pills */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20, alignItems: "center", flexWrap: "wrap" }}>
        <div className="tag-scroll" style={{ flex: 1 }}>
          {["All", "Engine", "Tyres", "AC/Electrical", "Maintenance", "Buying Advice"].map(t => (
            <button key={t} className={`tag-pill${tag === t ? " active" : ""}`} onClick={() => setTag(t)}>{t}</button>
          ))}
        </div>
        <button className="btn btn-green" style={{ padding: "9px 16px", fontSize: 13, flexShrink: 0 }} onClick={() => showToast("📝 Post editor coming soon!")}>
          <Ic n="plus" s={14} c="#fff" /> Ask
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {posts.map(p => (
          <div key={p.id} className="post fade-up">
            <div style={{ display: "flex", gap: 12 }}>
              <div className="avatar" style={{ width: 42, height: 42, background: `${p.clr}20`, color: p.clr, fontSize: 13 }}>{p.av}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 5, flexWrap: "wrap" }}>
                  <span className="serif" style={{ fontWeight: 700, fontSize: 14, color: T.text, flex: 1 }}>{p.title}</span>
                  <span style={{ background: T.greenPale, border: `1px solid ${T.greenBorder}`, color: T.green, padding: "2px 8px", borderRadius: 100, fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{p.tag}</span>
                </div>
                <div style={{ fontSize: 11, color: T.textMuted, marginBottom: 10 }}>{p.author} · {p.time}</div>
                <div style={{ display: "flex", gap: 16 }}>
                  <button onClick={() => setLiked(l => ({ ...l, [p.id]: !l[p.id] }))}
                    style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, fontSize: 13, color: liked[p.id] ? T.red : T.textMuted, fontFamily: "'Lato',sans-serif", padding: 0 }}>
                    <Ic n="heart" s={14} c={liked[p.id] ? T.red : T.textMuted} /> {p.likes + (liked[p.id] ? 1 : 0)}
                  </button>
                  <button onClick={() => showToast("Opening thread...")}
                    style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, fontSize: 13, color: T.textMuted, fontFamily: "'Lato',sans-serif", padding: 0 }}>
                    <Ic n="msg" s={14} c={T.textMuted} /> {p.replies}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── PARTS ─── */
function Parts({ showToast }) {
  const [cart, setCart] = useState([]);
  return (
    <div className="page">
      <div className="badge" style={{ marginBottom: 12 }}><Ic n="pkg" s={12} c={T.green} /> Marketplace</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 24, gap: 12, flexWrap: "wrap" }}>
        <div>
          <h2 className="serif" style={{ fontSize: "clamp(22px,3.5vw,30px)", fontWeight: 800, marginBottom: 4, color: T.text }}>Spare Parts Marketplace</h2>
          <p style={{ color: T.textMuted, fontSize: 14 }}>Authentic parts — OEM grade & genuinely certified</p>
        </div>
        <div style={{ background: T.white, border: `1.5px solid ${T.greenBorder}`, borderRadius: 12, padding: "9px 16px", display: "flex", alignItems: "center", gap: 7, boxShadow: `0 2px 10px ${T.shadow}` }}>
          <Ic n="pkg" s={16} c={T.green} />
          <span className="serif" style={{ fontWeight: 700, fontSize: 15, color: T.green }}>{cart.length} items</span>
        </div>
      </div>

      <div className="parts-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 40 }}>
        {parts.map(p => (
          <div key={p.id} className="pcard">
            <div style={{ height: 100, background: `linear-gradient(135deg,${p.clr}12,${p.clr}04)`, display: "flex", alignItems: "center", justifyContent: "center", animation: "float 3s ease-in-out infinite" }}>
              <div style={{ fontSize: 46 }}>{p.em}</div>
            </div>
            <div style={{ padding: 14 }}>
              <div style={{ display: "inline-block", background: `${p.clr}15`, color: p.clr, fontSize: 10, padding: "3px 8px", borderRadius: 100, marginBottom: 8, fontWeight: 700, letterSpacing: ".05em" }}>{p.badge}</div>
              <div className="serif" style={{ fontWeight: 700, fontSize: 14, marginBottom: 4, color: T.text }}>{p.name}</div>
              <div style={{ fontSize: 11, color: T.textMuted, marginBottom: 12 }}>{p.compat}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                <span className="serif" style={{ fontWeight: 800, fontSize: 16, color: T.green }}>{p.price}</span>
                <button className="btn btn-green" style={{ padding: "6px 12px", fontSize: 12 }}
                  onClick={() => { setCart(c => [...c, p]); showToast(`✅ ${p.name} added!`); }}>Add</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h3 className="serif" style={{ fontSize: 20, fontWeight: 700, marginBottom: 14, color: T.text }}>Service Reminders</h3>
      <div className="grid-3">
        {[{ label: "Oil Change", due: "Due in 2 weeks", em: "🛢️", pct: 75 }, { label: "Tyre Rotation", due: "Due in 1 month", em: "🛞", pct: 55 }, { label: "Annual Service", due: "Due in 3 months", em: "🔧", pct: 30 }].map(r => (
          <div key={r.label} className="card" style={{ padding: 16 }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontSize: 26 }}>{r.em}</span>
              <div>
                <div className="serif" style={{ fontWeight: 700, fontSize: 14, color: T.text }}>{r.label}</div>
                <div style={{ fontSize: 11, color: T.textMuted }}>{r.due}</div>
              </div>
            </div>
            <div className="prog-bar"><div className="prog-fill" style={{ width: `${r.pct}%` }} /></div>
            <div style={{ fontSize: 11, color: T.textMuted, marginTop: 5 }}>{r.pct}% of interval elapsed</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── SOS ─── */
function SOS({ showToast }) {
  const [triggered, setTriggered] = useState(false);
  const [count, setCount] = useState(5);
  const fire = () => {
    if (triggered) return; setTriggered(true); let c = 5;
    const iv = setInterval(() => { c--; setCount(c); if (c === 0) { clearInterval(iv); showToast("🚨 Emergency services notified! Help is on the way."); } }, 1000);
  };
  return (
    <div className="page" style={{ textAlign: "center", paddingTop: 40 }}>
      <div className="badge" style={{ marginBottom: 18, display: "inline-flex" }}><Ic n="shield" s={12} c={T.green} /> Emergency Mode</div>
      <h2 className="serif" style={{ fontSize: "clamp(26px,5vw,36px)", fontWeight: 800, marginBottom: 12, color: T.text }}>Emergency SOS</h2>
      <p style={{ color: T.textMuted, marginBottom: 44, fontSize: 15, lineHeight: 1.7, maxWidth: 420, margin: "0 auto 44px" }}>
        Press the button for immediate roadside assistance. Your GPS location is shared automatically.
      </p>

      <div style={{ display: "flex", justifyContent: "center", marginBottom: 44 }}>
        <div style={{ position: "relative" }}>
          {triggered && [0, .5, 1].map(d => <div key={d} style={{ position: "absolute", inset: -20, borderRadius: "50%", border: `2px solid ${T.red}55`, animation: `ripple 2s ${d}s ease-out infinite` }} />)}
          <button className="sos-circle" onClick={fire}>
            <span style={{ fontSize: 30 }}>🆘</span>
            <span style={{ fontFamily: "'Playfair Display',serif", fontWeight: 800, fontSize: 14, letterSpacing: ".1em" }}>
              {triggered ? (count > 0 ? `${count}s...` : "SENT") : "SOS"}
            </span>
          </button>
        </div>
      </div>

      {triggered && (
        <div className="slide-up" style={{ background: "#FDF0EE", border: `1.5px solid ${T.red}55`, borderRadius: 16, padding: 20, marginBottom: 32, maxWidth: 420, margin: "0 auto 32px" }}>
          <div className="serif" style={{ fontSize: 17, fontWeight: 700, color: T.red, marginBottom: 6 }}>
            {count > 0 ? `Alerting in ${count}s…` : "🚨 Emergency Alert Sent!"}
          </div>
          <div style={{ fontSize: 13, color: T.textMid }}>Location shared · Mechanic dispatched · ETA ~8 min</div>
        </div>
      )}

      <div className="grid-3" style={{ maxWidth: 500, margin: "0 auto" }}>
        {[{ ic: "truck", label: "Towing", clr: T.amber }, { ic: "wrench", label: "Breakdown", clr: T.green }, { ic: "shield", label: "Police / Medical", clr: T.red }].map(s => (
          <div key={s.label} className="card" style={{ padding: 18, cursor: "pointer" }} onClick={() => showToast(`Contacting ${s.label}…`)}>
            <div style={{ width: 46, height: 46, borderRadius: 12, background: `${s.clr}15`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px" }}>
              <Ic n={s.ic} s={22} c={s.clr} />
            </div>
            <div className="serif" style={{ fontWeight: 700, fontSize: 13, color: T.text }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── APP ROOT ─── */
export default function App() {
  const [page, setPage] = useState("Home");
  const [toast, setToast] = useState(null);
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  const pages = {
    "Home": <Home setPage={setPage} />,
    "Repair Finder": <RepairFinder />,
    "Mechanic": <Mechanic showToast={showToast} />,
    "AI Chat": <AIChat />,
    "Community": <Community showToast={showToast} />,
    "Parts": <Parts showToast={showToast} />,
    "SOS": <SOS showToast={showToast} />,
  };

  return (
    <>
      <style>{CSS}</style>
      <div style={{ minHeight: "100vh", background: T.cream }}>
        <Navbar page={page} setPage={setPage} />
        <main className="fade-in" key={page}>{pages[page]}</main>
        <footer style={{ borderTop: `1px solid ${T.creamDeep}`, padding: "18px 20px 80px", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, background: T.white, textAlign: "center" }}>
          <Logo size={22} />
          <div style={{ fontSize: 12, color: T.textMuted }}>© 2025 RoadMate · Sinu Behera & Ayush Nath</div>
          <div style={{ fontSize: 12, color: T.textMuted, fontStyle: "italic" }}>Find Help. Fix Faster. Drive Smarter.</div>
        </footer>
      </div>

      {toast && (
        <div className="toast">
          <div style={{ width: 30, height: 30, borderRadius: "50%", background: T.greenPale, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Ic n="check" s={15} c={T.green} />
          </div>
          <span style={{ fontSize: 13, fontWeight: 500, color: T.text }}>{toast}</span>
        </div>
      )}
    </>
  );
} 