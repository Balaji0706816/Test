"use client";

export default function Home() {
  const handleCheckout = async () => {
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
      });

      const data = await res.json();

      console.log("Checkout response:", data); // 👈 IMPORTANT

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "No checkout URL returned");
      }
    } catch (error: any) {
      console.error("Checkout error:", error);
      alert(error.message || "Network error");
    }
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
                <h2 style={styles.cardTitle}>
                  AI Automation Consultation
                </h2>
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
  },
  title: {
    fontSize: 64,
    lineHeight: 1,
    letterSpacing: "-0.07em",
    margin: "0 0 24px",
  },
  subtitle: {
    fontSize: 18,
    lineHeight: 1.8,
    color: "#cbd5e1",
    marginBottom: 34,
  },
  features: {
    display: "grid",
    gap: 14,
  },
  feature: {
    display: "flex",
    gap: 14,
    alignItems: "flex-start",
    background: "rgba(255,255,255,0.065)",
    border: "1px solid rgba(255,255,255,0.12)",
    padding: "16px 18px",
    borderRadius: 18,
  },
  check: {
    fontWeight: 900,
  },
  metrics: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 14,
    marginTop: 24,
  },
  cardWrap: {},
  card: {
    background: "white",
    color: "#0f172a",
    borderRadius: 32,
    padding: 34,
  },
  cardTop: {
    display: "flex",
    justifyContent: "space-between",
  },
  iconBox: {
    fontSize: 20,
  },
  label: {
    fontSize: 12,
  },
  cardTitle: {
    fontSize: 24,
  },
  cardDesc: {
    marginTop: 10,
  },
  divider: {
    height: 1,
    background: "#eee",
    margin: "20px 0",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
  },
  rowMuted: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 14,
    color: "#666",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 20,
  },
  button: {
    width: "100%",
    padding: "18px",
    borderRadius: 18,
    border: "none",
    background: "purple",
    color: "white",
    fontWeight: 800,
    cursor: "pointer",
  },
  note: {
    marginTop: 10,
    fontSize: 12,
  },
  bottomTrust: {
    marginTop: 10,
    textAlign: "center",
  },
};