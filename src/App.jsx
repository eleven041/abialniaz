import { useState, useRef } from "react";

// ── Geometric Islamic SVG patterns ──────────────────────────────────────────
const GeometricPattern = () => (
  <svg width="120" height="120" viewBox="0 0 120 120" style={{ opacity: 0.18 }}>
    <defs>
      <pattern id="geo" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
        <polygon points="30,2 58,17 58,47 30,62 2,47 2,17" fill="none" stroke="#C9A96E" strokeWidth="0.8"/>
        <polygon points="30,12 48,22 48,42 30,52 12,42 12,22" fill="none" stroke="#C9A96E" strokeWidth="0.5"/>
        <line x1="30" y1="2" x2="30" y2="62" stroke="#C9A96E" strokeWidth="0.3"/>
        <line x1="2" y1="17" x2="58" y2="47" stroke="#C9A96E" strokeWidth="0.3"/>
        <line x1="58" y1="17" x2="2" y2="47" stroke="#C9A96E" strokeWidth="0.3"/>
      </pattern>
    </defs>
    <rect width="120" height="120" fill="url(#geo)"/>
  </svg>
);

const StarMandala = ({ size = 80, opacity = 0.25 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" style={{ opacity }}>
    {[0,30,60,90,120,150].map(a => (
      <line key={a}
        x1="40" y1="5" x2="40" y2="75"
        stroke="#C9A96E" strokeWidth="0.6"
        transform={`rotate(${a} 40 40)`}
      />
    ))}
    {[0,45,90,135].map(a => (
      <ellipse key={a} cx="40" cy="40" rx="32" ry="8"
        fill="none" stroke="#C9A96E" strokeWidth="0.5"
        transform={`rotate(${a} 40 40)`}
      />
    ))}
    <circle cx="40" cy="40" r="5" fill="none" stroke="#C9A96E" strokeWidth="0.8"/>
  </svg>
);

const CrescentMoon = ({ size = 60 }) => (
  <svg width={size} height={size} viewBox="0 0 60 60">
    <defs>
      <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFE5A0"/>
        <stop offset="100%" stopColor="#C9A96E"/>
      </radialGradient>
    </defs>
    <circle cx="28" cy="30" r="22" fill="url(#moonGlow)"/>
    <circle cx="38" cy="24" r="18" fill="#0D1117"/>
    <circle cx="28" cy="30" r="3" fill="#FFE5A0" opacity="0.6"/>
  </svg>
);

const Lantern = ({ color = "#C9A96E", height = 70, delay = 0 }) => (
  <svg width="40" height={height} viewBox="0 0 40 80"
    style={{ animation: `sway 3s ease-in-out ${delay}s infinite alternate` }}>
    <line x1="20" y1="0" x2="20" y2="10" stroke={color} strokeWidth="1.5"/>
    <rect x="8" y="10" width="24" height="5" rx="2" fill={color}/>
    <path d="M10 15 Q6 40 10 60 L30 60 Q34 40 30 15 Z" fill={color} opacity="0.85"/>
    <line x1="10" y1="35" x2="30" y2="35" stroke="#fff" strokeWidth="0.5" opacity="0.4"/>
    <line x1="10" y1="42" x2="30" y2="42" stroke="#fff" strokeWidth="0.5" opacity="0.4"/>
    <ellipse cx="20" cy="60" rx="11" ry="3" fill={color}/>
    <line x1="15" y1="63" x2="12" y2="72" stroke={color} strokeWidth="1.2"/>
    <line x1="25" y1="63" x2="28" y2="72" stroke={color} strokeWidth="1.2"/>
    <ellipse cx="20" cy="38" rx="5" ry="7" fill="#FFE5A0" opacity="0.5"/>
  </svg>
);

// ── Photo placeholder component ─────────────────────────────────────────────
const PhotoFrame = ({ src, caption, index }) => {
  const frames = [
    "rotate(-3deg)",
    "rotate(2deg)",
    "rotate(-1.5deg)",
    "rotate(3deg)",
    "rotate(-2.5deg)",
    "rotate(1deg)",
  ];
  return (
    <div style={{
      transform: frames[index % frames.length],
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      cursor: "pointer",
      display: "inline-block",
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "rotate(0deg) scale(1.07)";
        e.currentTarget.style.zIndex = "10";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = frames[index % frames.length];
        e.currentTarget.style.zIndex = "1";
      }}
    >
      <div style={{
        background: "#1a1208",
        border: "2px solid #C9A96E",
        padding: "10px 10px 30px 10px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.7), 0 0 0 1px rgba(201,169,110,0.2)",
        position: "relative",
      }}>
        {src ? (
          <img src={src} alt={caption}
            style={{ width: "180px", height: "200px", objectFit: "cover", display: "block" }}/>
        ) : (
          <div style={{
            width: "180px", height: "200px",
            background: "linear-gradient(135deg, #1f1a0e 0%, #2d2415 50%, #1a1208 100%)",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            border: "1px dashed rgba(201,169,110,0.3)",
          }}>
            <StarMandala size={60} opacity={0.4}/>
            <p style={{
              color: "#C9A96E", fontSize: "10px", textAlign: "center",
              fontFamily: "'Crimson Text', serif", marginTop: "8px",
              padding: "0 10px", opacity: 0.7,
            }}>Your photo here</p>
          </div>
        )}
        <p style={{
          color: "#C9A96E", fontSize: "11px", textAlign: "center",
          fontFamily: "'Crimson Text', serif", fontStyle: "italic",
          marginTop: "8px", lineHeight: 1.3,
        }}>{caption}</p>
        {/* Decorative corner dots */}
        {[{top:6,left:6},{top:6,right:6},{bottom:24,left:6},{bottom:24,right:6}].map((pos,i) => (
          <div key={i} style={{
            position:"absolute", width:"5px", height:"5px",
            borderRadius:"50%", background:"#C9A96E", opacity:0.5, ...pos
          }}/>
        ))}
      </div>
    </div>
  );
};

// ── Memory data ──────────────────────────────────────────────────────────────
const memories = [
  { caption: "The day everything felt easy", id: 1 },
  { caption: "That laugh I'll never forget", id: 2 },
  { caption: "When time stood still for us", id: 3 },
  { caption: "Our quiet, golden moment", id: 4 },
  { caption: "Where every second mattered", id: 5 },
  { caption: "A memory I hold like a lantern", id: 6 },
];

// ── The poetic letter ────────────────────────────────────────────────────────
const letterLines = [
  "Laiba,",
  "",
  "In the soft glow of this Eid's crescent,",
  "I find myself searching for words worthy of you —",
  "and finding none, yet writing still.",
  "",
  "You are someone who makes ordinary moments",
  "feel like they belong in poetry.",
  "Your laughter is the kind that stays in rooms long after you've left.",
  "Your presence — a lantern in every room you walk into.",
  "",
  "This Eid, as the world fills with light and prayer,",
  "know that somewhere in this universe,",
  "someone is quietly grateful",
  "for every moment you chose to share with him.",
  "",
  "I do not ask for more than what has been given.",
  "I only ask that you receive this —",
  "a heart's honest wish,",
  "wrapped in the warmest Eid this year can offer.",
  "",
  "Eid Mubarak, Laiba.",
  "May your days be as beautiful as you are.",
  "May joy find you the way you found me —",
  "unexpectedly, and all at once.",
  "",
  "— Zain",
];

// ── Star field ───────────────────────────────────────────────────────────────
const generateStars = (n) =>
  Array.from({ length: n }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    r: Math.random() * 1.5 + 0.3,
    delay: Math.random() * 4,
    dur: Math.random() * 3 + 2,
  }));

const stars = generateStars(120);

// ── Floating particles ───────────────────────────────────────────────────────
const generateParticles = (n) =>
  Array.from({ length: n }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 8,
    dur: Math.random() * 6 + 6,
    opacity: Math.random() * 0.5 + 0.1,
  }));

const particles = generateParticles(20);

export default function EidMubarak() {
  const [phase, setPhase] = useState("splash"); // splash → main
  const [activeSection, setActiveSection] = useState(0);
  const [letterRevealed, setLetterRevealed] = useState(false);
  const [moonClicked, setMoonClicked] = useState(false);
  const [wishVisible, setWishVisible] = useState(false);
  const [uploadedPhotos, setUploadedPhotos] = useState({});
  const fileInputRef = useRef(null);
  const [currentUploadIndex, setCurrentUploadIndex] = useState(null);

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file || currentUploadIndex === null) return;
    const url = URL.createObjectURL(file);
    setUploadedPhotos(prev => ({ ...prev, [currentUploadIndex]: url }));
  };

  const triggerUpload = (index) => {
    setCurrentUploadIndex(index);
    fileInputRef.current?.click();
  };

  if (phase === "splash") {
    return (
      <div style={{
        minHeight: "100vh", background: "#080C10",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        fontFamily: "'Crimson Text', serif",
        position: "relative", overflow: "hidden",
      }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;1,400&family=Cinzel:wght@400;600;700&display=swap');
          @keyframes fadeInUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
          @keyframes twinkle { 0%,100%{opacity:0.2} 50%{opacity:1} }
          @keyframes sway { from{transform:rotate(-4deg)} to{transform:rotate(4deg)} }
          @keyframes floatUp { 0%{transform:translateY(0) rotate(0deg);opacity:0.6} 100%{transform:translateY(-100vh) rotate(20deg);opacity:0} }
          @keyframes pulseMoon { 0%,100%{filter:drop-shadow(0 0 12px #C9A96E80)} 50%{filter:drop-shadow(0 0 30px #C9A96ECC)} }
          @keyframes shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
          @keyframes expandLine { from{width:0} to{width:160px} }
          @keyframes revealLetter { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
          @keyframes bigWish { 0%{opacity:0;transform:scale(0.7) translateY(20px)} 60%{transform:scale(1.05) translateY(-4px)} 100%{opacity:1;transform:scale(1) translateY(0)} }
          @keyframes orbFloat { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-18px)} }
          @keyframes starBurst { 0%{transform:scale(0) rotate(0deg);opacity:0} 50%{opacity:1} 100%{transform:scale(1.5) rotate(180deg);opacity:0} }
        `}</style>

        {/* Stars */}
        <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%", pointerEvents:"none" }}>
          {stars.map(s => (
            <circle key={s.id} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r}
              fill="#FFE5A0"
              style={{ animation: `twinkle ${s.dur}s ${s.delay}s ease-in-out infinite` }}
            />
          ))}
        </svg>

        {/* Geometric corners */}
        <div style={{ position:"absolute", top:20, left:20, opacity:0.3 }}><StarMandala size={80}/></div>
        <div style={{ position:"absolute", top:20, right:20, opacity:0.3 }}><StarMandala size={80}/></div>
        <div style={{ position:"absolute", bottom:20, left:20, opacity:0.3 }}><StarMandala size={80}/></div>
        <div style={{ position:"absolute", bottom:20, right:20, opacity:0.3 }}><StarMandala size={80}/></div>

        {/* Lanterns */}
        <div style={{ position:"absolute", top:0, left:"8%", animation:"fadeInUp 1s 0.5s both" }}>
          <Lantern color="#C9A96E" height={80} delay={0}/>
        </div>
        <div style={{ position:"absolute", top:0, right:"8%", animation:"fadeInUp 1s 0.8s both" }}>
          <Lantern color="#8B6914" height={70} delay={0.5}/>
        </div>
        <div style={{ position:"absolute", top:0, left:"22%", animation:"fadeInUp 1s 0.3s both" }}>
          <Lantern color="#A07820" height={90} delay={1}/>
        </div>
        <div style={{ position:"absolute", top:0, right:"22%", animation:"fadeInUp 1s 0.6s both" }}>
          <Lantern color="#C9A96E" height={75} delay={0.3}/>
        </div>

        {/* Floating particles */}
        {particles.map(p => (
          <div key={p.id} style={{
            position:"absolute",
            left:`${p.x}%`, bottom:"-10px",
            width:`${p.size}px`, height:`${p.size}px`,
            borderRadius:"50%",
            background:"radial-gradient(circle, #C9A96E, transparent)",
            opacity: p.opacity,
            animation: `floatUp ${p.dur}s ${p.delay}s linear infinite`,
            pointerEvents:"none",
          }}/>
        ))}

        <div style={{ textAlign:"center", zIndex:10, padding:"20px" }}>
          <div style={{ animation:"pulseMoon 3s ease-in-out infinite", marginBottom:"20px" }}>
            <CrescentMoon size={90}/>
          </div>

          <div style={{
            fontFamily:"'Cinzel', serif", fontSize:"clamp(11px, 2.5vw, 14px)",
            letterSpacing:"0.5em", color:"#8B6914",
            animation:"fadeInUp 1s 0.2s both",
            textTransform:"uppercase", marginBottom:"8px",
          }}>
            A gift of words & memory
          </div>

          <h1 style={{
            fontFamily:"'Cinzel', serif",
            fontSize:"clamp(40px, 8vw, 80px)",
            fontWeight:700,
            background:"linear-gradient(135deg, #8B6914, #FFE5A0, #C9A96E, #8B6914)",
            backgroundSize:"300% auto",
            WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
            animation:"fadeInUp 1s 0.4s both, shimmer 4s linear infinite",
            lineHeight:1.1, margin:"0 0 4px",
          }}>Eid Mubarak</h1>

          <h2 style={{
            fontFamily:"'Cinzel', serif",
            fontSize:"clamp(24px, 5vw, 48px)",
            fontWeight:400, color:"#C9A96E",
            animation:"fadeInUp 1s 0.6s both",
            margin:"0 0 24px", letterSpacing:"0.15em",
          }}>Laiba</h2>

          <div style={{
            width:"160px", height:"1px",
            background:"linear-gradient(90deg, transparent, #C9A96E, transparent)",
            margin:"0 auto 24px",
            animation:"expandLine 1.5s 1s both",
          }}/>

          <p style={{
            color:"rgba(201,169,110,0.7)", fontSize:"clamp(14px, 2vw, 16px)",
            fontStyle:"italic", animation:"fadeInUp 1s 1s both",
            maxWidth:"340px", lineHeight:1.6, marginBottom:"36px",
          }}>
            A journey through our memories,<br/>crafted with love by Zain
          </p>

          <button
            onClick={() => setPhase("main")}
            style={{
              background:"transparent",
              border:"1px solid #C9A96E",
              color:"#C9A96E",
              fontFamily:"'Cinzel', serif",
              fontSize:"13px", letterSpacing:"0.3em",
              padding:"14px 40px",
              cursor:"pointer",
              textTransform:"uppercase",
              animation:"fadeInUp 1s 1.3s both",
              transition:"all 0.3s ease",
              position:"relative", overflow:"hidden",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "#C9A96E22";
              e.currentTarget.style.boxShadow = "0 0 30px #C9A96E44";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Begin the Journey ✦
          </button>
        </div>
      </div>
    );
  }

  // ── MAIN EXPERIENCE ────────────────────────────────────────────────────────
  return (
    <div style={{
      minHeight:"100vh",
      background:"linear-gradient(180deg, #060A0E 0%, #0D1117 40%, #0A0E08 100%)",
      color:"#C9A96E",
      fontFamily:"'Crimson Text', serif",
      position:"relative", overflowX:"hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;1,400&family=Cinzel:wght@400;600;700&display=swap');
        @keyframes fadeInUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes twinkle { 0%,100%{opacity:0.15} 50%{opacity:0.9} }
        @keyframes sway { from{transform:rotate(-4deg)} to{transform:rotate(4deg)} }
        @keyframes floatUp { 0%{transform:translateY(0) rotate(0deg);opacity:0.5} 100%{transform:translateY(-100vh) rotate(20deg);opacity:0} }
        @keyframes pulseMoon { 0%,100%{filter:drop-shadow(0 0 12px #C9A96E80)} 50%{filter:drop-shadow(0 0 30px #C9A96ECC)} }
        @keyframes shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
        @keyframes expandLine { from{width:0} to{width:200px} }
        @keyframes revealLetter { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes bigWish { 0%{opacity:0;transform:scale(0.7)} 100%{opacity:1;transform:scale(1)} }
        @keyframes orbFloat { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-14px)} }
        @keyframes navGlow { 0%,100%{opacity:0.5} 50%{opacity:1} }
        @keyframes moonBeat { 0%,100%{transform:scale(1)} 50%{transform:scale(1.1)} }
      `}</style>

      {/* Hidden file input */}
      <input ref={fileInputRef} type="file" accept="image/*"
        style={{ display:"none" }} onChange={handlePhotoUpload}/>

      {/* Star field */}
      <svg style={{ position:"fixed", inset:0, width:"100%", height:"100%", pointerEvents:"none", zIndex:0 }}>
        {stars.map(s => (
          <circle key={s.id} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="#FFE5A0"
            style={{ animation:`twinkle ${s.dur}s ${s.delay}s ease-in-out infinite` }}/>
        ))}
      </svg>

      {/* Floating particles */}
      {particles.map(p => (
        <div key={p.id} style={{
          position:"fixed", left:`${p.x}%`, bottom:"-10px",
          width:`${p.size}px`, height:`${p.size}px`,
          borderRadius:"50%",
          background:"radial-gradient(circle, #C9A96E, transparent)",
          opacity:p.opacity,
          animation:`floatUp ${p.dur}s ${p.delay}s linear infinite`,
          pointerEvents:"none", zIndex:0,
        }}/>
      ))}

      {/* ── Navigation ── */}
      <nav style={{
        position:"fixed", top:0, left:0, right:0, zIndex:100,
        background:"rgba(6,10,14,0.85)",
        backdropFilter:"blur(12px)",
        borderBottom:"1px solid rgba(201,169,110,0.15)",
        display:"flex", justifyContent:"center", gap:"8px",
        padding:"12px 16px",
        flexWrap:"wrap",
      }}>
        {["✦ Opening","✦ Memories","✦ Letter","✦ Eid Wish"].map((label, i) => (
          <button key={i} onClick={() => {
            setActiveSection(i);
            if (i === 2) { setTimeout(() => setLetterRevealed(true), 600); }
            if (i === 3) { setTimeout(() => setWishVisible(true), 400); }
          }}
            style={{
              background: activeSection === i ? "rgba(201,169,110,0.15)" : "transparent",
              border: activeSection === i ? "1px solid #C9A96E" : "1px solid rgba(201,169,110,0.2)",
              color: activeSection === i ? "#FFE5A0" : "#8B6914",
              fontFamily:"'Cinzel', serif", fontSize:"10px",
              letterSpacing:"0.2em", padding:"8px 16px",
              cursor:"pointer", transition:"all 0.3s ease",
              textTransform:"uppercase",
            }}
          >{label}</button>
        ))}
      </nav>

      {/* ── SECTION 0: Opening ── */}
      {activeSection === 0 && (
        <section style={{
          minHeight:"100vh", display:"flex", flexDirection:"column",
          alignItems:"center", justifyContent:"center",
          padding:"100px 24px 60px", position:"relative", zIndex:1,
        }}>
          {/* Lanterns top */}
          <div style={{ position:"absolute", top:60, left:"5%", animation:"fadeInUp 1s both" }}>
            <Lantern color="#C9A96E" height={90} delay={0}/>
          </div>
          <div style={{ position:"absolute", top:60, right:"5%", animation:"fadeInUp 1s 0.3s both" }}>
            <Lantern color="#8B6914" height={80} delay={1}/>
          </div>
          <div style={{ position:"absolute", top:60, left:"18%", animation:"fadeInUp 1s 0.6s both" }}>
            <Lantern color="#A07820" height={100} delay={0.5}/>
          </div>
          <div style={{ position:"absolute", top:60, right:"18%", animation:"fadeInUp 1s 0.9s both" }}>
            <Lantern color="#C9A96E" height={85} delay={1.5}/>
          </div>

          {/* Geometric borders */}
          <div style={{ position:"absolute", top:80, left:30, animation:"fadeInUp 1.5s 0.5s both" }}>
            <StarMandala size={100} opacity={0.2}/>
          </div>
          <div style={{ position:"absolute", top:80, right:30, animation:"fadeInUp 1.5s 0.7s both" }}>
            <StarMandala size={100} opacity={0.2}/>
          </div>

          {/* Moon */}
          <div style={{ animation:"pulseMoon 3s ease-in-out infinite, fadeInUp 1s 0.2s both", marginBottom:"20px" }}>
            <CrescentMoon size={100}/>
          </div>

          <div style={{
            fontFamily:"'Cinzel', serif", fontSize:"clamp(10px, 2vw, 13px)",
            letterSpacing:"0.6em", color:"#8B6914",
            textTransform:"uppercase", animation:"fadeInUp 1s 0.4s both",
            marginBottom:"10px",
          }}>
            Eid ul Fitr 1446H
          </div>

          <h1 style={{
            fontFamily:"'Cinzel', serif",
            fontSize:"clamp(48px, 10vw, 100px)",
            fontWeight:700,
            background:"linear-gradient(135deg, #8B6914 0%, #FFE5A0 40%, #C9A96E 60%, #8B6914 100%)",
            backgroundSize:"300% auto",
            WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
            animation:"fadeInUp 1s 0.5s both, shimmer 5s linear infinite",
            lineHeight:1, margin:"0 0 8px", textAlign:"center",
          }}>
            Eid Mubarak
          </h1>

          <div style={{
            fontFamily:"'Cinzel', serif",
            fontSize:"clamp(28px, 6vw, 60px)",
            fontWeight:400, color:"#C9A96E",
            animation:"fadeInUp 1s 0.7s both",
            letterSpacing:"0.2em", marginBottom:"16px",
          }}>
            Laiba
          </div>

          <div style={{
            width:"200px", height:"1px",
            background:"linear-gradient(90deg, transparent, #C9A96E, transparent)",
            margin:"0 auto 20px",
            animation:"expandLine 2s 1s both",
          }}/>

          <p style={{
            fontSize:"clamp(16px, 2.5vw, 20px)", fontStyle:"italic",
            color:"rgba(201,169,110,0.75)", textAlign:"center",
            maxWidth:"480px", lineHeight:1.8,
            animation:"fadeInUp 1s 1s both",
            marginBottom:"40px",
          }}>
            "Every star in tonight's sky carries a whisper —<br/>
            a quiet prayer for your happiness."
          </p>

          {/* Decorative Islamic border */}
          <div style={{
            border:"1px solid rgba(201,169,110,0.25)",
            padding:"20px 40px",
            position:"relative",
            animation:"fadeInUp 1s 1.2s both",
            textAlign:"center",
          }}>
            <div style={{ position:"absolute", top:-12, left:"50%", transform:"translateX(-50%)" }}>
              <StarMandala size={24} opacity={0.8}/>
            </div>
            <p style={{
              color:"#8B6914", fontSize:"13px",
              fontFamily:"'Cinzel', serif", letterSpacing:"0.3em",
              textTransform:"uppercase", margin:0,
            }}>
              From Zain, with a full heart
            </p>
          </div>

          <button
            onClick={() => setActiveSection(1)}
            style={{
              marginTop:"48px",
              background:"transparent",
              border:"1px solid rgba(201,169,110,0.4)",
              color:"#C9A96E",
              fontFamily:"'Cinzel', serif", fontSize:"11px",
              letterSpacing:"0.3em", padding:"12px 32px",
              cursor:"pointer", animation:"fadeInUp 1s 1.5s both",
              textTransform:"uppercase", transition:"all 0.3s",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "#C9A96E22"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            Open Our Memories ✦
          </button>
        </section>
      )}

      {/* ── SECTION 1: Memories ── */}
      {activeSection === 1 && (
        <section style={{
          minHeight:"100vh", padding:"100px 24px 60px",
          position:"relative", zIndex:1,
        }}>
          <div style={{ textAlign:"center", marginBottom:"50px" }}>
            <div style={{ animation:"fadeInUp 0.8s both" }}>
              <StarMandala size={50} opacity={0.6}/>
            </div>
            <h2 style={{
              fontFamily:"'Cinzel', serif",
              fontSize:"clamp(28px, 5vw, 48px)",
              fontWeight:700, color:"#C9A96E",
              animation:"fadeInUp 0.8s 0.2s both",
              marginTop:"8px",
            }}>Our Memories</h2>
            <div style={{
              width:"160px", height:"1px",
              background:"linear-gradient(90deg, transparent, #C9A96E, transparent)",
              margin:"12px auto 16px", animation:"expandLine 1.5s 0.4s both",
            }}/>
            <p style={{
              color:"rgba(201,169,110,0.6)", fontStyle:"italic",
              fontSize:"16px", animation:"fadeInUp 0.8s 0.5s both",
              marginBottom:"8px",
            }}>
              Click a frame to add your photo together
            </p>
            <p style={{
              color:"rgba(201,169,110,0.4)", fontSize:"12px",
              fontFamily:"'Cinzel', serif", letterSpacing:"0.2em",
              animation:"fadeInUp 0.8s 0.6s both",
            }}>
              These are the moments that cannot be unnamed
            </p>
          </div>

          {/* Photo grid */}
          <div style={{
            display:"flex", flexWrap:"wrap",
            gap:"24px", justifyContent:"center",
            maxWidth:"900px", margin:"0 auto 50px",
          }}>
            {memories.map((mem, i) => (
              <div key={mem.id}
                style={{ animation:`fadeInUp 0.8s ${0.1 * i + 0.3}s both`, cursor:"pointer" }}
                onClick={() => triggerUpload(i)}
                title="Click to add your photo"
              >
                <PhotoFrame
                  src={uploadedPhotos[i] || null}
                  caption={mem.caption}
                  index={i}
                  isReal={!!uploadedPhotos[i]}
                />
              </div>
            ))}
          </div>

          {/* Decorative strip */}
          <div style={{
            textAlign:"center", borderTop:"1px solid rgba(201,169,110,0.15)",
            paddingTop:"40px", animation:"fadeInUp 0.8s 0.8s both",
          }}>
            <p style={{
              color:"rgba(201,169,110,0.5)", fontStyle:"italic",
              fontSize:"18px", maxWidth:"500px", margin:"0 auto 32px",
              lineHeight:1.8,
            }}>
              "Every photograph is a certificate of presence —<br/>
              proof that you and I, once, were here."
            </p>
            <button
              onClick={() => { setActiveSection(2); setTimeout(() => setLetterRevealed(true), 600); }}
              style={{
                background:"transparent",
                border:"1px solid rgba(201,169,110,0.4)",
                color:"#C9A96E",
                fontFamily:"'Cinzel', serif", fontSize:"11px",
                letterSpacing:"0.3em", padding:"12px 32px",
                cursor:"pointer", textTransform:"uppercase", transition:"all 0.3s",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "#C9A96E22"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              Read the Letter ✦
            </button>
          </div>
        </section>
      )}

      {/* ── SECTION 2: Letter ── */}
      {activeSection === 2 && (
        <section style={{
          minHeight:"100vh", padding:"100px 24px 80px",
          display:"flex", flexDirection:"column",
          alignItems:"center", position:"relative", zIndex:1,
        }}>
          <div style={{ animation:"fadeInUp 0.8s both", textAlign:"center", marginBottom:"40px" }}>
            <StarMandala size={50} opacity={0.6}/>
            <h2 style={{
              fontFamily:"'Cinzel', serif",
              fontSize:"clamp(24px, 4vw, 40px)",
              fontWeight:700, color:"#C9A96E", marginTop:"8px",
            }}>A Letter</h2>
            <div style={{
              width:"120px", height:"1px",
              background:"linear-gradient(90deg, transparent, #C9A96E, transparent)",
              margin:"10px auto",
              animation:"expandLine 1.5s 0.3s both",
            }}/>
            <p style={{ color:"rgba(201,169,110,0.5)", fontStyle:"italic", fontSize:"14px" }}>
              Written in the quiet of Eid's first night
            </p>
          </div>

          {/* Letter parchment */}
          <div style={{
            maxWidth:"640px", width:"100%",
            background:"linear-gradient(160deg, #110E06 0%, #1a1208 60%, #0f0c05 100%)",
            border:"1px solid rgba(201,169,110,0.25)",
            padding:"clamp(24px, 5vw, 56px)",
            position:"relative",
            animation:"fadeInUp 0.8s 0.2s both",
            boxShadow:"0 0 60px rgba(0,0,0,0.8), inset 0 0 40px rgba(201,169,110,0.03)",
          }}>
            {/* Corner ornaments */}
            {[{top:16,left:16},{top:16,right:16},{bottom:16,left:16},{bottom:16,right:16}].map((pos,i) => (
              <div key={i} style={{ position:"absolute", ...pos, opacity:0.4 }}>
                <StarMandala size={28}/>
              </div>
            ))}

            {/* Decorative top line */}
            <div style={{ textAlign:"center", marginBottom:"24px" }}>
              <div style={{
                width:"60%", height:"1px",
                background:"linear-gradient(90deg, transparent, #C9A96E60, transparent)",
                margin:"0 auto",
              }}/>
            </div>

            {letterLines.map((line, i) => (
              <p key={i} style={{
                fontFamily:"'Crimson Text', serif",
                fontSize:"clamp(15px, 2vw, 18px)",
                lineHeight: line === "" ? "0.8" : "1.9",
                color: i === 0 ? "#C9A96E" : i === letterLines.length - 1 ? "#8B6914" : "rgba(201,169,110,0.85)",
                fontWeight: (i === 0 || i === letterLines.length - 1) ? 600 : 400,
                fontStyle: i === 0 || i === letterLines.length - 1 ? "normal" : "italic",
                margin: line === "" ? "4px 0" : "0",
                animation: letterRevealed ? `revealLetter 0.6s ${i * 0.06}s both` : "none",
                opacity: letterRevealed ? 1 : 0,
              }}>
                {line || "\u00A0"}
              </p>
            ))}

            <div style={{ textAlign:"center", marginTop:"24px" }}>
              <div style={{
                width:"60%", height:"1px",
                background:"linear-gradient(90deg, transparent, #C9A96E60, transparent)",
                margin:"0 auto",
              }}/>
            </div>
          </div>

          <button
            onClick={() => { setActiveSection(3); setTimeout(() => setWishVisible(true), 400); }}
            style={{
              marginTop:"40px",
              background:"transparent",
              border:"1px solid rgba(201,169,110,0.4)",
              color:"#C9A96E",
              fontFamily:"'Cinzel', serif", fontSize:"11px",
              letterSpacing:"0.3em", padding:"12px 32px",
              cursor:"pointer", textTransform:"uppercase", transition:"all 0.3s",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "#C9A96E22"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            Final Eid Wish ✦
          </button>
        </section>
      )}

      {/* ── SECTION 3: Eid Wish ── */}
      {activeSection === 3 && (
        <section style={{
          minHeight:"100vh", padding:"100px 24px 80px",
          display:"flex", flexDirection:"column",
          alignItems:"center", justifyContent:"center",
          position:"relative", zIndex:1, textAlign:"center",
        }}>
          {/* Extra lanterns */}
          {[5,15,30,70,82,92].map((left, i) => (
            <div key={i} style={{
              position:"absolute", top:0, left:`${left}%`,
              animation:`fadeInUp 1s ${i*0.15}s both`,
            }}>
              <Lantern
                color={i%2===0 ? "#C9A96E" : "#8B6914"}
                height={60 + (i%3)*20}
                delay={i*0.3}
              />
            </div>
          ))}

          {/* Orbiting mandalas */}
          <div style={{ position:"absolute", top:"15%", left:"5%", animation:"orbFloat 4s ease-in-out infinite" }}>
            <StarMandala size={70} opacity={0.2}/>
          </div>
          <div style={{ position:"absolute", top:"15%", right:"5%", animation:"orbFloat 5s 1s ease-in-out infinite" }}>
            <StarMandala size={70} opacity={0.2}/>
          </div>
          <div style={{ position:"absolute", bottom:"20%", left:"8%", animation:"orbFloat 3.5s 0.5s ease-in-out infinite" }}>
            <StarMandala size={50} opacity={0.15}/>
          </div>
          <div style={{ position:"absolute", bottom:"20%", right:"8%", animation:"orbFloat 4.5s 1.5s ease-in-out infinite" }}>
            <StarMandala size={50} opacity={0.15}/>
          </div>

          {/* Moon */}
          <div
            onClick={() => setMoonClicked(true)}
            style={{
              cursor: moonClicked ? "default" : "pointer",
              animation:"pulseMoon 2.5s ease-in-out infinite, fadeInUp 1s both",
              marginBottom:"24px",
              transition:"transform 0.3s",
              position:"relative",
            }}
            title="Click the moon ✨"
          >
            <CrescentMoon size={120}/>
            {!moonClicked && (
              <div style={{
                position:"absolute", bottom:"-20px", left:"50%", transform:"translateX(-50%)",
                color:"rgba(201,169,110,0.5)", fontSize:"10px",
                fontFamily:"'Cinzel', serif", letterSpacing:"0.2em",
                whiteSpace:"nowrap",
              }}>tap me ✦</div>
            )}
          </div>

          {wishVisible && (
            <>
              <div style={{
                fontFamily:"'Cinzel', serif",
                fontSize:"clamp(9px, 1.8vw, 12px)",
                letterSpacing:"0.7em", color:"#8B6914",
                textTransform:"uppercase",
                animation:"bigWish 1s 0.1s both",
                marginBottom:"10px", marginTop:"20px",
              }}>
                This Eid · This Heart · This Wish
              </div>

              <h1 style={{
                fontFamily:"'Cinzel', serif",
                fontSize:"clamp(42px, 9vw, 90px)",
                fontWeight:700,
                background:"linear-gradient(135deg, #6B4F10, #FFE5A0, #C9A96E, #FFE5A0, #8B6914)",
                backgroundSize:"400% auto",
                WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
                animation:"bigWish 1s 0.3s both, shimmer 4s linear infinite",
                lineHeight:1, margin:"0 0 8px",
              }}>
                Eid Mubarak
              </h1>

              <h2 style={{
                fontFamily:"'Cinzel', serif",
                fontSize:"clamp(30px, 6vw, 60px)",
                color:"#C9A96E", fontWeight:400,
                letterSpacing:"0.2em",
                animation:"bigWish 1s 0.5s both",
                margin:"0 0 24px",
              }}>
                Laiba ✦
              </h2>

              <div style={{
                width:"220px", height:"1px",
                background:"linear-gradient(90deg, transparent, #C9A96E, transparent)",
                margin:"0 auto 32px",
                animation:"expandLine 2s 0.8s both",
              }}/>

              {moonClicked ? (
                <div style={{
                  animation:"bigWish 1s both",
                  maxWidth:"520px",
                  border:"1px solid rgba(201,169,110,0.2)",
                  padding:"32px",
                  background:"rgba(201,169,110,0.05)",
                  position:"relative",
                }}>
                  <div style={{ position:"absolute", top:-12, left:"50%", transform:"translateX(-50%)" }}>
                    <StarMandala size={24} opacity={0.9}/>
                  </div>
                  <p style={{
                    fontSize:"clamp(16px, 2.5vw, 20px)",
                    fontStyle:"italic", color:"rgba(201,169,110,0.9)",
                    lineHeight:2, margin:0,
                  }}>
                    "Laiba — your happiness has always been
worth more to me than my own.
That is not ordinary. That is not a story
that ends when you turn away.

You were my first. You will be my last.
And if your happiness lives with someone else,
I will not complain — I will only pray
that it is everything you deserve.

I ask for nothing, Laiba.
Only this — please never hate me.
That is the smallest thing
I could ever ask of you."

— Zain, always
                  </p>
                  <p style={{
                    color:"#8B6914", fontSize:"13px",
                    fontFamily:"'Cinzel', serif", letterSpacing:"0.3em",
                    marginTop:"20px", textTransform:"uppercase",
                  }}>
                    — Zain
                  </p>
                </div>
              ) : (
                <p style={{
                  color:"rgba(201,169,110,0.6)", fontStyle:"italic",
                  fontSize:"clamp(15px, 2.5vw, 19px)",
                  maxWidth:"460px", lineHeight:1.9,
                  animation:"bigWish 1s 0.7s both",
                }}>
                  "Laiba — your happiness has always been worth more to me than my own. 
                  That is not ordinary. That is not a story that ends when you turn away.
                  You were my first. You will be my last. And if your happiness lives with someone else, 
                  I will not complain — I will only pray that it is everything you deserve.
                  I ask for nothing, Laiba. Only this — please never hate me. 
                  That is the smallest thing I could ever ask of you."
                  — Zain, always
                </p>
              )}

              {!moonClicked && (
                <p style={{
                  marginTop:"32px",
                  color:"rgba(201,169,110,0.35)", fontSize:"12px",
                  fontFamily:"'Cinzel', serif", letterSpacing:"0.3em",
                  animation:"bigWish 1s 1s both",
                }}>
                  ✦ Click the moon for a hidden message ✦
                </p>
              )}
            </>
          )}

          {/* Return */}
          <button
            onClick={() => { setActiveSection(0); setWishVisible(false); setMoonClicked(false); }}
            style={{
              marginTop:"50px",
              background:"transparent",
              border:"1px solid rgba(201,169,110,0.2)",
              color:"rgba(201,169,110,0.5)",
              fontFamily:"'Cinzel', serif", fontSize:"10px",
              letterSpacing:"0.3em", padding:"10px 24px",
              cursor:"pointer", textTransform:"uppercase", transition:"all 0.3s",
            }}
            onMouseEnter={e => { e.currentTarget.style.color = "#C9A96E"; e.currentTarget.style.borderColor = "#C9A96E55"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "rgba(201,169,110,0.5)"; e.currentTarget.style.borderColor = "rgba(201,169,110,0.2)"; }}
          >
            ← Begin Again
          </button>
        </section>
      )}
    </div>
  );
}
