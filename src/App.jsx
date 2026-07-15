import React, { useState } from "react";
import { Search, Heart, ShoppingBag, Package, User, Plus, ChevronLeft, MoreHorizontal } from "lucide-react";

const CATEGORIES = ["Hammasi", "Pijamalar", "Xalatlar", "Ichki kiyim", "Sovg' to'plami"];

const PRODUCTS = [
  { id: 1, name: "Ipak pijama to'plami", sub: "Blush Silk", price: 420000, stock: 14, tone: "blush", cat: "Pijamalar" },
  { id: 2, name: "Satin tungi ko'ylak", sub: "Midnight Rose", price: 310000, stock: 21, tone: "plum", cat: "Pijamalar", tag: "Yangi" },
  { id: 3, name: "Uzun xalat, kружevo bilan", sub: "Lace Trim Robe", price: 380000, stock: 9, tone: "ivory", cat: "Xalatlar" },
  { id: 4, name: "Kружevali komplekt", sub: "Lace Set", price: 265000, stock: 17, tone: "rose", cat: "Ichki kiyim" },
  { id: 5, name: "Sovg'a qutisi: to'liq to'plam", sub: "3 dona, quti bilan", price: 590000, stock: 6, tone: "gold", cat: "Sovg' to'plami", tag: "Sevimli" },
  { id: 6, name: "Yumshoq shortik + top", sub: "Cloud Cotton", price: 210000, stock: 30, tone: "plum", cat: "Pijamalar" },
];

const TONES = {
  blush: { base: "#E7C7CC", deep: "#C98B94" },
  plum: { base: "#6B3A52", deep: "#3D1F30" },
  ivory: { base: "#EFE6DC", deep: "#B8935F" },
  rose: { base: "#D9A9A0", deep: "#9C5B62" },
  gold: { base: "#C9A66B", deep: "#8C6B3E" },
};

function formatSom(n) {
  return n.toLocaleString("ru-RU").replace(/,/g, " ") + " so'm";
}

function MoonHeartMark({ size = 22, color = "#B8935F" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <path d="M24 6C15.4 6 8.4 13 8.4 21.6C8.4 30.2 15.4 37.2 24 37.2C27.6 37.2 30.9 36 33.5 33.9C29.9 34.9 25.9 34.2 22.9 31.6C17.7 27.1 17.1 19.2 21.6 14C23.9 11.3 27 9.9 30.1 9.8C28.3 7.7 26.2 6 24 6Z" fill={color} />
      <path d="M15 26.5C15 24.5 16.6 22.9 18.6 22.9C19.6 22.9 20.5 23.3 21.1 24C21.7 23.3 22.6 22.9 23.6 22.9C25.6 22.9 27.2 24.5 27.2 26.5C27.2 29.6 24.1 32 21.1 34C18.1 32 15 29.6 15 26.5Z" fill={color} />
    </svg>
  );
}

export default function LuneliaApp() {
  const [activeCat, setActiveCat] = useState("Hammasi");
  const [favorites, setFavorites] = useState({});
  const [cart, setCart] = useState({});

  const filtered = activeCat === "Hammasi" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === activeCat);
  const toggleFav = (id) => setFavorites((f) => ({ ...f, [id]: !f[id] }));
  const addToCart = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <div style={{ fontFamily: "'Poppins', 'Inter', sans-serif", background: "#F7F1EA", minHeight: "100vh", maxWidth: 430, margin: "0 auto", display: "flex", flexDirection: "column", color: "#2B1B22" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Poppins:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        .lun-scroll::-webkit-scrollbar { display: none; }
        .lun-card { transition: transform .18s ease, box-shadow .18s ease; }
        .lun-card:active { transform: scale(0.98); }
        .lun-pill { transition: background .15s ease, color .15s ease; white-space: nowrap; }
        .lun-plus:active { transform: scale(0.9); }
        @keyframes twinkle { 0%, 100% { opacity: .35; transform: scale(1); } 50% { opacity: 1; transform: scale(1.25); } }
      `}</style>

      <div style={{ background: "#3D1F30", color: "#F1E4D8", padding: "14px 18px 22px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottomLeftRadius: 28, borderBottomRightRadius: 28, position: "relative", overflow: "hidden" }}>
        {[...Array(10)].map((_, i) => (
          <span key={i} style={{ position: "absolute", width: 3, height: 3, borderRadius: "50%", background: "#C9A66B", top: `${8 + ((i * 37) % 60)}%`, left: `${(i * 53) % 100}%`, animation: `twinkle ${2 + (i % 3)}s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }} />
        ))}
        <button style={{ background: "none", border: "none", color: "#F1E4D8", display: "flex", alignItems: "center", gap: 2, fontSize: 15, cursor: "pointer", padding: 0, zIndex: 1 }}>
          <ChevronLeft size={18} /> Yopish
        </button>
        <div style={{ textAlign: "center", zIndex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 600 }}>Lunelia</div>
          <div style={{ fontSize: 11, opacity: 0.65, marginTop: 1 }}>mini-ilova</div>
        </div>
        <MoreHorizontal size={20} style={{ zIndex: 1 }} />
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 18px 12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <MoonHeartMark size={26} />
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontWeight: 600, fontSize: 30, color: "#3D1F30" }}>Lunelia</span>
        </div>
        <div style={{ border: "1px solid #D9C7B8", borderRadius: 20, padding: "6px 14px", fontSize: 13, fontWeight: 600, color: "#3D1F30" }}>UZ</div>
      </div>

      <div style={{ padding: "0 18px 14px" }}>
        <div style={{ background: "#fff", borderRadius: 16, padding: "13px 16px", display: "flex", alignItems: "center", gap: 10, boxShadow: "0 1px 3px rgba(61,31,48,0.06)" }}>
          <Search size={18} color="#B8935F" />
          <span style={{ color: "#B7A79B", fontSize: 14.5 }}>Qidirish...</span>
        </div>
      </div>

      <div className="lun-scroll" style={{ display: "flex", gap: 8, padding: "0 18px 16px", overflowX: "auto" }}>
        {CATEGORIES.map((cat) => (
          <button key={cat} className="lun-pill" onClick={() => setActiveCat(cat)} style={{ border: "none", borderRadius: 20, padding: "10px 18px", fontSize: 14, fontWeight: 600, cursor: "pointer", background: activeCat === cat ? "#9C5B62" : "#fff", color: activeCat === cat ? "#fff" : "#5B4550", flexShrink: 0 }}>
            {cat}
          </button>
        ))}
      </div>

      <div style={{ padding: "0 18px 20px" }}>
        <div style={{ background: "linear-gradient(135deg, #3D1F30 0%, #6B3A52 100%)", borderRadius: 20, padding: "22px 20px", color: "#F1E4D8", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", right: -18, top: -18, opacity: 0.18 }}>
            <MoonHeartMark size={110} color="#C9A66B" />
          </div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontWeight: 600, fontSize: 21, marginBottom: 6, position: "relative" }}>
            🌙 Shaxsiy to'plam buyurtma qiling
          </div>
          <div style={{ fontSize: 13.5, opacity: 0.85, marginBottom: 16, position: "relative" }}>
            O'lcham, rang va gul-noma siz tanlaysiz
          </div>
          <button style={{ background: "rgba(241,228,216,0.16)", border: "1px solid rgba(241,228,216,0.35)", color: "#F1E4D8", borderRadius: 14, padding: "12px 18px", width: "100%", fontSize: 14.5, fontWeight: 600, cursor: "pointer", position: "relative" }}>
            Buyurtma qilish →
          </button>
        </div>
      </div>

      <div style={{ padding: "0 18px 100px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, flex: 1 }}>
        {filtered.map((p) => {
          const tone = TONES[p.tone];
          return (
            <div key={p.id} className="lun-card" style={{ background: "#fff", borderRadius: 20, overflow: "hidden", boxShadow: "0 2px 10px rgba(61,31,48,0.07)" }}>
              <div style={{ height: 150, background: `linear-gradient(160deg, ${tone.base} 0%, ${tone.deep} 100%)`, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <MoonHeartMark size={44} color="rgba(255,255,255,0.55)" />
                {p.tag && (
                  <div style={{ position: "absolute", left: 10, top: 10, background: "rgba(61,31,48,0.55)", color: "#F1E4D8", fontSize: 11, fontWeight: 600, padding: "4px 9px", borderRadius: 10 }}>
                    {p.tag}
                  </div>
                )}
                <button onClick={() => toggleFav(p.id)} style={{ position: "absolute", right: 10, top: 10, background: "rgba(255,255,255,0.85)", border: "none", borderRadius: "50%", width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                  <Heart size={15} color={favorites[p.id] ? "#9C5B62" : "#B7A79B"} fill={favorites[p.id] ? "#9C5B62" : "none"} />
                </button>
              </div>
              <div style={{ padding: "12px 12px 14px" }}>
                <div style={{ fontSize: 14.5, fontWeight: 600, lineHeight: 1.25 }}>{p.name}</div>
                <div style={{ fontSize: 11.5, color: "#B7A79B", marginTop: 2 }}>{p.sub}</div>
                <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 10 }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#3D1F30" }}>{formatSom(p.price)}</div>
                    <div style={{ fontSize: 11, color: "#B7A79B", marginTop: 2 }}>Qoldi: {p.stock} ta</div>
                  </div>
                  <button className="lun-plus" onClick={() => addToCart(p.id)} style={{ background: "#9C5B62", border: "none", borderRadius: "50%", width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
                    <Plus size={17} color="#fff" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ position: "sticky", bottom: 0, background: "#fff", borderTop: "1px solid #F0E6DE", display: "flex", justifyContent: "space-around", padding: "10px 0 16px" }}>
        {[
          { icon: <MoonHeartMark size={20} />, label: "Bosh sahifa", active: true },
          { icon: <Heart size={20} color={Object.values(favorites).some(Boolean) ? "#9C5B62" : "#8C7A73"} fill={Object.values(favorites).some(Boolean) ? "#9C5B62" : "none"} />, label: "Sevimli" },
          { icon: (<div style={{ position: "relative" }}><ShoppingBag size={20} color="#8C7A73" />{cartCount > 0 && (<span style={{ position: "absolute", top: -6, right: -8, background: "#9C5B62", color: "#fff", fontSize: 9, fontWeight: 700, borderRadius: "50%", width: 15, height: 15, display: "flex", alignItems: "center", justifyContent: "center" }}>{cartCount}</span>)}</div>), label: "Savat" },
          { icon: <Package size={20} color="#8C7A73" />, label: "Buyurtma" },
          { icon: <User size={20} color="#8C7A73" />, label: "Profil" },
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, fontSize: 10.5, fontWeight: 600, color: item.active ? "#9C5B62" : "#8C7A73" }}>
            {item.icon}
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}
