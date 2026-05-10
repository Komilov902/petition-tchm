import { useState, useEffect, useRef } from "react";

const STORAGE_KEY = "tchuameni_voted";
const BASE_VOTES = 0;

export default function App() {
  const [votes, setVotes] = useState(BASE_VOTES);
  const [hasVoted, setHasVoted] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [showBurst, setShowBurst] = useState(false);
  const [displayVotes, setDisplayVotes] = useState(BASE_VOTES);
  const [shakeBtn, setShakeBtn] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const voted = localStorage.getItem(STORAGE_KEY);
    if (voted) {
      setHasVoted(true);
      setVotes(BASE_VOTES + 1);
      setDisplayVotes(BASE_VOTES + 1);
    }
  }, []);

  const animateCounter = (from, to) => {
    const duration = 1200;
    const steps = 60;
    const increment = (to - from) / steps;
    let current = from;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      current += increment;
      setDisplayVotes(Math.round(current));
      if (step >= steps) {
        clearInterval(timer);
        setDisplayVotes(to);
      }
    }, duration / steps);
  };

  const handleVote = () => {
    if (hasVoted) {
      setShakeBtn(true);
      setTimeout(() => setShakeBtn(false), 600);
      return;
    }
    setAnimating(true);
    setShowBurst(true);
    const newVotes = votes + 1;
    setVotes(newVotes);
    animateCounter(votes, newVotes);
    localStorage.setItem(STORAGE_KEY, "true");
    setTimeout(() => {
      setHasVoted(true);
      setAnimating(false);
    }, 800);
    setTimeout(() => setShowBurst(false), 1000);
  };

  const particles = Array.from({ length: 16 }, (_, i) => i);

  return (
    <div style={styles.root}>
      {/* Animated background */}
      <div style={styles.bgOverlay} />
      <div style={styles.bgGrid} />

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.badge}>PETITION OFFICIELLE</div>
          <div style={styles.rmLogo}>
            <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
              <circle cx="19" cy="19" r="18" stroke="#C9A84C" strokeWidth="2" fill="none" />
              <text x="19" y="24" textAnchor="middle" fill="#C9A84C" fontSize="13" fontWeight="bold" fontFamily="serif">RM</text>
            </svg>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main style={styles.main}>
        {/* Vote Counter */}
        <div style={styles.counterSection}>
          <div style={styles.counterCard}>
            <div style={styles.counterGlow} />
            <p style={styles.counterLabel}>SIGNATURES RECUEILLIES</p>
            <div ref={counterRef} style={styles.counterNumber}>
              {displayVotes.toLocaleString("fr-FR")}
            </div>
            <div style={styles.counterBar}>
              <div
                style={{
                  ...styles.counterBarFill,
                  width: `${Math.min((displayVotes / 60000) * 100, 100)}%`,
                }}
              />
            </div>
            <p style={styles.counterGoal}>Objectif : 60 000 signatures</p>
          </div>
        </div>

        {/* Title Block */}
        <div style={styles.titleBlock}>
          <div style={styles.outLabel}>OUT</div>
          <h1 style={styles.playerName}>TCHOUAMENI</h1>
          <div style={styles.titleUnderline} />
          <p style={styles.subtitle}>
            Exigeons le depart de Aurelien Tchouameni du Real Madrid.
            <br />
            Chaque voix compte. Signe maintenant.
          </p>
        </div>

        {/* Player Visual */}
        <div style={styles.playerCard}>
          <div style={styles.playerCardInner}>
            <div style={styles.jerseyNumber}>8</div>
            <div style={styles.playerInfo}>
              <span style={styles.playerFullName}>Aurelien Tchouameni</span>
              <span style={styles.playerRole}>Milieu defensif - Real Madrid</span>
            </div>
            <div style={styles.statsRow}>
              {[
                { label: "Buts", val: "3" },
                { label: "Passes", val: "7" },
                { label: "Note moy.", val: "5.8" },
                { label: "Matchs rat.", val: "12" },
              ].map((s) => (
                <div key={s.label} style={styles.statBox}>
                  <span style={styles.statVal}>{s.val}</span>
                  <span style={styles.statLabel}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vote Button */}
        <div style={styles.voteSection}>
          <div style={styles.burstContainer}>
            {showBurst &&
              particles.map((i) => (
                <div
                  key={i}
                  style={{
                    ...styles.particle,
                    transform: `rotate(${(360 / 16) * i}deg) translateY(-60px)`,
                    background: i % 2 === 0 ? "#C9A84C" : "#EF4444",
                    animationDelay: `${i * 0.03}s`,
                  }}
                />
              ))}
          </div>

          <button
            onClick={handleVote}
            style={{
              ...styles.voteBtn,
              ...(hasVoted ? styles.votedBtn : {}),
              ...(animating ? styles.animatingBtn : {}),
              ...(shakeBtn ? styles.shakingBtn : {}),
            }}
            disabled={animating}
          >
            <span style={styles.voteBtnInner}>
              {hasVoted ? (
                <>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" style={{ marginRight: 8 }}>
                    <path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  VOTE ENREGISTRE
                </>
              ) : (
                <>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" style={{ marginRight: 8 }}>
                    <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  SIGNER LA PETITION
                </>
              )}
            </span>
          </button>

          {hasVoted && (
            <p style={styles.thankYou}>
              Merci pour ta signature ! Partage pour amplifier le mouvement.
            </p>
          )}
          {!hasVoted && (
            <p style={styles.voteHint}>Un seul vote par personne</p>
          )}
        </div>

        {/* Share */}
        <div style={styles.shareRow}>
          {["Twitter / X", "WhatsApp", "Copier le lien"].map((platform) => (
            <button key={platform} style={styles.shareBtn}>
              {platform}
            </button>
          ))}
        </div>

        {/* Reasons */}
        <section style={styles.reasonsSection}>
          <h2 style={styles.reasonsTitle}>POURQUOI IL DOIT PARTIR</h2>
          <div style={styles.reasonsGrid}>
            {[
              {
                icon: "01",
                title: "Performances insuffisantes",
                desc: "Saison apres saison, le niveau de jeu reste en dessous des standards du Real Madrid.",
              },
              {
                icon: "02",
                title: "Manque de leadership",
                desc: "Incapable d'assumer les matchs importants et de faire la difference dans les grandes occasions.",
              },
              {
                icon: "03",
                title: "Mauvaise gestion du ballon",
                desc: "Trop de pertes de balle en zone dangereuse, mettant en danger la solidite defensive.",
              },
              {
                icon: "04",
                title: "Alternative meilleure",
                desc: "De nombreux milieux de classe mondiale sont disponibles pour elever le niveau de l'equipe.",
              },
            ].map((r) => (
              <div key={r.icon} style={styles.reasonCard}>
                <div style={styles.reasonIcon}>{r.icon}</div>
                <h3 style={styles.reasonCardTitle}>{r.title}</h3>
                <p style={styles.reasonCardDesc}>{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer style={styles.footer}>
          <p style={styles.footerText}>
            Cette petition est une initiative de supporters du Real Madrid.
            <br />
            Nous respectons le joueur en tant que personne mais exigeons
            <br />
            de meilleures performances sportives.
          </p>
          <div style={styles.footerDivider} />
          <p style={styles.footerCopy}>
            Tchouameni Out Petition &copy; 2025 <br />
            made by Komilov
            
          </p>
        </footer>
      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@400;600;700;900&family=Barlow:wght@400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #0a0a0f;
          font-family: 'Barlow', sans-serif;
          min-height: 100vh;
          overflow-x: hidden;
        }

        @keyframes fadeSlideDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 30px rgba(201,168,76,0.3), 0 0 60px rgba(201,168,76,0.1); }
          50% { box-shadow: 0 0 50px rgba(201,168,76,0.5), 0 0 100px rgba(201,168,76,0.2); }
        }

        @keyframes counterPop {
          0% { transform: scale(1); }
          50% { transform: scale(1.15); }
          100% { transform: scale(1); }
        }

        @keyframes burst {
          0% { opacity: 1; transform: rotate(var(--r)) translateY(0px) scale(1); }
          100% { opacity: 0; transform: rotate(var(--r)) translateY(-80px) scale(0); }
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-5px); }
          80% { transform: translateX(5px); }
        }

        @keyframes barFill {
          from { width: 0; }
        }

        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        @keyframes bgPulse {
          0%, 100% { opacity: 0.03; }
          50% { opacity: 0.07; }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .vote-btn-hover:hover:not(:disabled) {
          transform: translateY(-3px) scale(1.02) !important;
          box-shadow: 0 20px 60px rgba(239,68,68,0.5) !important;
        }

        .share-btn-hover:hover {
          background: rgba(201,168,76,0.15) !important;
          border-color: #C9A84C !important;
          color: #C9A84C !important;
        }

        .reason-card-hover:hover {
          border-color: rgba(201,168,76,0.4) !important;
          transform: translateY(-4px) !important;
          background: rgba(201,168,76,0.05) !important;
        }
      `}</style>
    </div>
  );
}

const styles = {
  root: {
    minHeight: "100vh",
    background: "#0a0a0f",
    position: "relative",
    overflowX: "hidden",
  },
  bgOverlay: {
    position: "fixed",
    inset: 0,
    background:
      "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(239,68,68,0.12) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 80% 80%, rgba(201,168,76,0.08) 0%, transparent 50%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  bgGrid: {
    position: "fixed",
    inset: 0,
    backgroundImage:
      "linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)",
    backgroundSize: "60px 60px",
    pointerEvents: "none",
    zIndex: 0,
    animation: "bgPulse 6s ease-in-out infinite",
  },
  header: {
    position: "relative",
    zIndex: 10,
    borderBottom: "1px solid rgba(201,168,76,0.15)",
    background: "rgba(10,10,15,0.8)",
    backdropFilter: "blur(20px)",
    animation: "fadeSlideDown 0.6s ease",
  },
  headerInner: {
    maxWidth: 900,
    margin: "0 auto",
    padding: "14px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  badge: {
    fontSize: 11,
    fontFamily: "'Barlow Condensed', sans-serif",
    fontWeight: 700,
    letterSpacing: "0.2em",
    color: "#C9A84C",
    background: "rgba(201,168,76,0.1)",
    border: "1px solid rgba(201,168,76,0.3)",
    padding: "5px 14px",
    borderRadius: 2,
  },
  rmLogo: {
    display: "flex",
    alignItems: "center",
  },
  main: {
    position: "relative",
    zIndex: 1,
    maxWidth: 860,
    margin: "0 auto",
    padding: "0 20px 60px",
  },
  counterSection: {
    marginTop: 48,
    animation: "fadeSlideDown 0.8s ease 0.1s both",
  },
  counterCard: {
    position: "relative",
    background: "linear-gradient(135deg, rgba(15,15,22,0.95) 0%, rgba(20,20,30,0.95) 100%)",
    border: "1px solid rgba(201,168,76,0.25)",
    borderRadius: 8,
    padding: "32px 40px",
    textAlign: "center",
    overflow: "hidden",
    animation: "pulseGlow 4s ease-in-out infinite",
  },
  counterGlow: {
    position: "absolute",
    top: -40,
    left: "50%",
    transform: "translateX(-50%)",
    width: 200,
    height: 80,
    background: "rgba(201,168,76,0.15)",
    borderRadius: "50%",
    filter: "blur(30px)",
    pointerEvents: "none",
  },
  counterLabel: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: "0.25em",
    color: "rgba(201,168,76,0.7)",
    marginBottom: 10,
  },
  counterNumber: {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: "clamp(56px, 10vw, 90px)",
    color: "#fff",
    lineHeight: 1,
    background: "linear-gradient(135deg, #fff 0%, #C9A84C 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    letterSpacing: "0.02em",
    transition: "all 0.1s",
  },
  counterBar: {
    height: 4,
    background: "rgba(255,255,255,0.07)",
    borderRadius: 2,
    marginTop: 20,
    marginBottom: 10,
    overflow: "hidden",
  },
  counterBarFill: {
    height: "100%",
    background: "linear-gradient(90deg, #EF4444, #C9A84C)",
    borderRadius: 2,
    transition: "width 1.2s ease",
    animation: "barFill 2s ease",
  },
  counterGoal: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 12,
    color: "rgba(255,255,255,0.3)",
    letterSpacing: "0.1em",
  },
  titleBlock: {
    textAlign: "center",
    marginTop: 56,
    animation: "fadeSlideUp 0.8s ease 0.2s both",
  },
  outLabel: {
    display: "inline-block",
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: 14,
    letterSpacing: "0.5em",
    color: "#EF4444",
    background: "rgba(239,68,68,0.1)",
    border: "1px solid rgba(239,68,68,0.35)",
    padding: "6px 20px",
    marginBottom: 16,
    borderRadius: 2,
  },
  playerName: {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: "clamp(64px, 15vw, 128px)",
    lineHeight: 0.9,
    color: "#fff",
    letterSpacing: "0.03em",
    textShadow:
      "0 0 80px rgba(239,68,68,0.3), 0 4px 30px rgba(0,0,0,0.8)",
    background:
      "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.7) 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  titleUnderline: {
    width: 80,
    height: 3,
    background: "linear-gradient(90deg, transparent, #EF4444, transparent)",
    margin: "20px auto",
    borderRadius: 2,
  },
  subtitle: {
    fontFamily: "'Barlow', sans-serif",
    fontSize: 16,
    color: "rgba(255,255,255,0.5)",
    lineHeight: 1.7,
    maxWidth: 440,
    margin: "0 auto",
  },
  playerCard: {
    marginTop: 36,
    animation: "fadeSlideUp 0.8s ease 0.3s both",
  },
  playerCardInner: {
    background:
      "linear-gradient(135deg, rgba(20,20,30,0.9) 0%, rgba(12,12,20,0.9) 100%)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 8,
    padding: "24px 32px",
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 20,
  },
  jerseyNumber: {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: 64,
    color: "rgba(201,168,76,0.15)",
    lineHeight: 1,
    minWidth: 64,
    userSelect: "none",
  },
  playerInfo: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    flex: 1,
    minWidth: 160,
  },
  playerFullName: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 20,
    fontWeight: 700,
    color: "#fff",
    letterSpacing: "0.05em",
  },
  playerRole: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 13,
    color: "rgba(255,255,255,0.35)",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
  },
  statsRow: {
    display: "flex",
    gap: 12,
    flexWrap: "wrap",
  },
  statBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 4,
    padding: "10px 16px",
    minWidth: 60,
  },
  statVal: {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: 26,
    color: "#EF4444",
    lineHeight: 1,
  },
  statLabel: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 10,
    color: "rgba(255,255,255,0.35)",
    letterSpacing: "0.12em",
    marginTop: 3,
    textTransform: "uppercase",
  },
  voteSection: {
    textAlign: "center",
    marginTop: 48,
    position: "relative",
    animation: "fadeSlideUp 0.8s ease 0.4s both",
  },
  burstContainer: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 0,
    height: 0,
    pointerEvents: "none",
  },
  particle: {
    position: "absolute",
    width: 8,
    height: 8,
    borderRadius: "50%",
    animation: "burst 0.8s ease-out forwards",
  },
  voteBtn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 18,
    fontWeight: 700,
    letterSpacing: "0.15em",
    color: "#fff",
    background: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
    border: "none",
    padding: "20px 52px",
    borderRadius: 4,
    cursor: "pointer",
    boxShadow: "0 10px 40px rgba(239,68,68,0.35), 0 2px 8px rgba(0,0,0,0.5)",
    transition: "all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
    position: "relative",
    overflow: "hidden",
    minWidth: 260,
  },
  votedBtn: {
    background: "linear-gradient(135deg, #166534 0%, #14532d 100%)",
    boxShadow: "0 10px 40px rgba(22,101,52,0.3)",
    cursor: "default",
  },
  animatingBtn: {
    transform: "scale(0.97)",
  },
  shakingBtn: {
    animation: "shake 0.6s ease",
  },
  voteBtnInner: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    position: "relative",
    zIndex: 1,
  },
  thankYou: {
    marginTop: 16,
    fontFamily: "'Barlow', sans-serif",
    fontSize: 14,
    color: "rgba(134,239,172,0.8)",
    lineHeight: 1.6,
  },
  voteHint: {
    marginTop: 12,
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 12,
    color: "rgba(255,255,255,0.2)",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
  },
  shareRow: {
    display: "flex",
    justifyContent: "center",
    gap: 12,
    marginTop: 32,
    flexWrap: "wrap",
    animation: "fadeSlideUp 0.8s ease 0.5s both",
  },
  shareBtn: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: "0.1em",
    color: "rgba(255,255,255,0.4)",
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.1)",
    padding: "10px 22px",
    borderRadius: 4,
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  reasonsSection: {
    marginTop: 72,
    animation: "fadeSlideUp 0.8s ease 0.6s both",
  },
  reasonsTitle: {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: 36,
    color: "#fff",
    letterSpacing: "0.1em",
    textAlign: "center",
    marginBottom: 32,
  },
  reasonsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 16,
  },
  reasonCard: {
    background: "rgba(15,15,22,0.8)",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: 6,
    padding: "24px 20px",
    transition: "all 0.25s ease",
    cursor: "default",
  },
  reasonIcon: {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: 40,
    color: "rgba(201,168,76,0.2)",
    lineHeight: 1,
    marginBottom: 12,
  },
  reasonCardTitle: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 15,
    fontWeight: 700,
    color: "#fff",
    marginBottom: 8,
    letterSpacing: "0.05em",
    textTransform: "uppercase",
  },
  reasonCardDesc: {
    fontFamily: "'Barlow', sans-serif",
    fontSize: 13,
    color: "rgba(255,255,255,0.35)",
    lineHeight: 1.6,
  },
  footer: {
    marginTop: 72,
    textAlign: "center",
    padding: "0 0 20px",
    animation: "fadeSlideUp 0.8s ease 0.7s both",
  },
  footerText: {
    fontFamily: "'Barlow', sans-serif",
    fontSize: 13,
    color: "rgba(255,255,255,0.2)",
    lineHeight: 1.8,
  },
  footerDivider: {
    width: 40,
    height: 1,
    background: "rgba(201,168,76,0.2)",
    margin: "20px auto",
  },
  footerCopy: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 11,
    color: "rgba(255,255,255,0.12)",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
  },
};