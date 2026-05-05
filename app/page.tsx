"use client";

export default function Home() {
  const handleCheckout = async () => {
    const res = await fetch("/api/checkout", { method: "POST" });
    const data = await res.json();

    if (data.url) window.location.href = data.url;
    else alert("Something went wrong. Please try again.");
  };

  return (
    <main style={styles.page}>
      <div style={styles.bgGlowOne} />
      <div style={styles.bgGlowTwo} />

      <nav style={styles.nav}>
        <div style={styles.brand}>
          <div style={styles.logoMark}>W</div>
          <div>
            <div style={styles.logo}>Webaigen</div>
            <div style={styles.logoSub}>AI Software Studio</div>
          </div>
        </div>

        <div style={styles.secure}>Secure Payment</div>
      </nav>

      <section style={styles.wrapper}>
        <div style={styles.left}>
          <span style={styles.badge}>AI Automation • Software • Growth</span>

          <h1 style={styles.title}>
            Transform your business with intelligent digital systems.
          </h1>

          <p style={styles.subtitle}>
            Webaigen helps businesses automate repetitive tasks, build modern
            web applications, and launch AI-powered solutions that improve
            speed, accuracy, and customer experience.
          </p>

          <div style={styles.features}>
            <div style={styles.feature}>
              <span style={styles.check}>✓</span>
              <div>
                <strong>AI workflow automation</strong>
                <p>Reduce manual work with smart business processes.</p>
              </div>
            </div>

            <div style={styles.feature}>
              <span style={styles.check}>✓</span>
              <div>
                <strong>Custom software development</strong>
                <p>Build scalable dashboards, tools, and web platforms.</p>
              </div>
            </div>

            <div style={styles.feature}>
              <span style={styles.check}>✓</span>
              <div>
                <strong>Business-ready implementation</strong>
                <p>Reliable systems designed for real operational use.</p>
              </div>
            </div>
          </div>

          <div style={styles.metrics}>
            <div>
              <strong>24/7</strong>
              <span>Automation Focus</span>
            </div>
            <div>
              <strong>AI</strong>
              <span>First Solutions</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Custom Strategy</span>
            </div>
          </div>
        </div>

        <div style={styles.cardWrap}>
          <div style={styles.card}>
            <div style={styles.cardTop}>
              <div>
                <p style={styles.label}>Service Summary</p>
                <h2 style={styles.cardTitle}>AI Automation Consultation</h2>
              </div>
              <div style={styles.iconBox}>✦</div>
            </div>

            <p style={styles.cardDesc}>
              A focused discovery session to understand your business needs and
              identify the best automation or software solution.
            </p>

            <div style={styles.divider} />

            <div style={styles.row}>
              <span>Consultation & System Planning</span>
              <strong>$25.00</strong>
            </div>

            <div style={styles.rowMuted}>
              <span>Includes</span>
              <span>Workflow review</span>
            </div>

            <div style={styles.rowMuted}>
              <span>Focus</span>
              <span>AI automation strategy</span>
            </div>

            <div style={styles.rowMuted}>
              <span>Delivery</span>
              <span>Personalized recommendation</span>
            </div>

            <div style={styles.divider} />

            <div style={styles.totalRow}>
              <span>Total Due</span>
              <strong>$25.00 USD</strong>
            </div>

            <button onClick={handleCheckout} style={styles.button}>
              Start Secure Payment
            </button>

            <p style={styles.note}>
              Your payment is processed through a secure encrypted checkout.
            </p>
          </div>

          <div style={styles.bottomTrust}>
            <span>Protected checkout</span>
            <span>•</span>
            <span>Business-grade security</span>
          </div>
        </div>
      </section>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    position: "relative",
    overflow: "hidden",
    background:
      "linear-gradient(135deg, #020617 0%, #07111f 45%, #0f172a 100%)",
    color: "white",
    fontFamily:
      "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Arial",
    padding: 32,
  },
  bgGlowOne: {
    position: "absolute",
    width: 520,
    height: 520,
    borderRadius: "50%",
    background: "rgba(99,102,241,0.28)",
    filter: "blur(120px)",
    top: -160,
    left: -120,
  },
  bgGlowTwo: {
    position: "absolute",
    width: 420,
    height: 420,
    borderRadius: "50%",
    background: "rgba(14,165,233,0.16)",
    filter: "blur(120px)",
    bottom: -160,
    right: -100,
  },
  nav: {
    position: "relative",
    zIndex: 2,
    maxWidth: 1180,
    margin: "0 auto 76px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  logoMark: {
    width: 42,
    height: 42,
    borderRadius: 14,
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 900,
    boxShadow: "0 12px 30px rgba(99,102,241,0.35)",
  },
  logo: {
    fontSize: 22,
    fontWeight: 850,
    letterSpacing: "-0.04em",
  },
  logoSub: {
    fontSize: 12,
    color: "#94a3b8",
    marginTop: 2,
  },
  secure: {
    fontSize: 14,
    color: "#e2e8f0",
    border: "1px solid rgba(255,255,255,0.14)",
    padding: "11px 16px",
    borderRadius: 999,
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(14px)",
  },
  wrapper: {
    position: "relative",
    zIndex: 2,
    maxWidth: 1180,
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1.08fr 0.92fr",
    gap: 56,
    alignItems: "center",
  },
  left: {
    maxWidth: 670,
  },
  badge: {
    display: "inline-block",
    padding: "10px 16px",
    borderRadius: 999,
    background: "rgba(99,102,241,0.18)",
    color: "#dbeafe",
    fontSize: 14,
    fontWeight: 800,
    marginBottom: 24,
    border: "1px solid rgba(199,210,254,0.22)",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18)",
  },
  title: {
    fontSize: 64,
    lineHeight: 1,
    letterSpacing: "-0.07em",
    margin: "0 0 24px",
    maxWidth: 720,
  },
  subtitle: {
    fontSize: 18,
    lineHeight: 1.8,
    color: "#cbd5e1",
    maxWidth: 610,
    marginBottom: 34,
  },
  features: {
    display: "grid",
    gap: 14,
    maxWidth: 610,
  },
  feature: {
    display: "flex",
    gap: 14,
    alignItems: "flex-start",
    background: "rgba(255,255,255,0.065)",
    border: "1px solid rgba(255,255,255,0.12)",
    padding: "16px 18px",
    borderRadius: 18,
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
  },
  check: {
    width: 24,
    height: 24,
    borderRadius: "50%",
    background: "rgba(99,102,241,0.22)",
    color: "#c7d2fe",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 900,
    flexShrink: 0,
    marginTop: 2,
  },
  metrics: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 14,
    marginTop: 24,
    maxWidth: 610,
  },
  cardWrap: {
    position: "relative",
  },
  card: {
    background: "rgba(255,255,255,0.98)",
    color: "#0f172a",
    borderRadius: 32,
    padding: 34,
    boxShadow:
      "0 34px 100px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.9)",
    border: "1px solid rgba(255,255,255,0.6)",
  },
  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    gap: 20,
    alignItems: "flex-start",
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 16,
    background: "#eef2ff",
    color: "#4f46e5",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 22,
    fontWeight: 900,
  },
  label: {
    margin: "0 0 8px",
    color: "#64748b",
    fontSize: 13,
    fontWeight: 800,
    textTransform: "uppercase",
    letterSpacing: "0.1em",
  },
  cardTitle: {
    margin: 0,
    fontSize: 28,
    lineHeight: 1.2,
    letterSpacing: "-0.04em",
  },
  cardDesc: {
    margin: "18px 0 0",
    color: "#64748b",
    fontSize: 15,
    lineHeight: 1.7,
  },
  divider: {
    height: 1,
    background: "#e2e8f0",
    margin: "24px 0",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    gap: 20,
    fontSize: 16,
    marginBottom: 18,
  },
  rowMuted: {
    display: "flex",
    justifyContent: "space-between",
    gap: 24,
    fontSize: 14,
    color: "#64748b",
    marginBottom: 14,
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: 20,
    fontSize: 23,
    marginBottom: 24,
  },
  button: {
    width: "100%",
    padding: "18px 22px",
    borderRadius: 18,
    border: "none",
    background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
    color: "white",
    fontSize: 16,
    fontWeight: 850,
    cursor: "pointer",
    boxShadow: "0 18px 42px rgba(79,70,229,0.38)",
  },
  note: {
    textAlign: "center",
    color: "#64748b",
    fontSize: 13,
    margin: "18px 0 0",
    lineHeight: 1.5,
  },
  bottomTrust: {
    marginTop: 18,
    display: "flex",
    justifyContent: "center",
    gap: 10,
    color: "#94a3b8",
    fontSize: 13,
  },
};