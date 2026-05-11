import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --white: #fff;
          --black: #1d1d1f;
          --gray-soft: #f5f5f7;
          --gray-mid: #6e6e73;
          --accent: #0071e3;
          --font: -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif;
        }
        html { scroll-behavior: smooth; }
        body { font-family: var(--font); background: var(--white); color: var(--black); overflow-x: hidden; -webkit-font-smoothing: antialiased; }

        nav { position: fixed; top: 0; left: 0; right: 0; height: 48px; background: rgba(255,255,255,0.8); backdrop-filter: saturate(180%) blur(20px); border-bottom: 0.5px solid rgba(0,0,0,0.12); display: flex; align-items: center; justify-content: space-between; padding: 0 22px; z-index: 999; }
        .nav-logo { font-size: 17px; font-weight: 600; letter-spacing: -0.3px; }
        .nav-links { display: flex; gap: 28px; list-style: none; }
        .nav-links a { font-size: 12px; color: var(--black); text-decoration: none; opacity: 0.85; transition: opacity 0.2s; }
        .nav-links a:hover { opacity: 1; }
        .nav-cta { font-size: 12px; color: var(--accent); text-decoration: none; font-weight: 500; }

        .hero { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 100px 24px 60px; background: radial-gradient(ellipse 80% 60% at 50% 0%, #e8f0ff 0%, #fff 70%); }
        .hero-eyebrow { font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: var(--accent); text-transform: uppercase; margin-bottom: 16px; opacity: 0; animation: fadeUp 0.8s 0.1s ease forwards; }
        .hero-title { font-size: clamp(40px, 7vw, 80px); font-weight: 700; letter-spacing: -0.04em; line-height: 1.05; max-width: 800px; margin-bottom: 22px; opacity: 0; animation: fadeUp 0.9s 0.25s ease forwards; }
        .hero-title span { color: var(--accent); }
        .hero-subtitle { font-size: clamp(17px, 2.5vw, 21px); font-weight: 300; color: var(--gray-mid); max-width: 560px; line-height: 1.6; margin-bottom: 40px; opacity: 0; animation: fadeUp 0.9s 0.4s ease forwards; }
        .hero-actions { display: flex; gap: 14px; flex-wrap: wrap; justify-content: center; opacity: 0; animation: fadeUp 0.9s 0.55s ease forwards; }
        .btn-primary { background: var(--accent); color: #fff; border: none; padding: 14px 28px; border-radius: 980px; font-size: 15px; font-weight: 500; cursor: pointer; text-decoration: none; transition: background 0.2s, transform 0.15s; }
        .btn-primary:hover { background: #005ec4; transform: scale(1.02); }
        .btn-secondary { background: transparent; color: var(--accent); border: none; padding: 14px 28px; border-radius: 980px; font-size: 15px; font-weight: 500; cursor: pointer; text-decoration: none; }

        .hero-device { margin-top: 60px; opacity: 0; animation: fadeUp 1s 0.7s ease forwards; width: min(700px, 90vw); }
        .device-frame { background: var(--black); border-radius: 24px; padding: 12px; box-shadow: 0 50px 100px rgba(0,0,0,0.15); }
        .device-screen { background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%); border-radius: 14px; height: 360px; display: flex; align-items: center; justify-content: center; overflow: hidden; position: relative; }
        .screen-glow { position: absolute; width: 300px; height: 300px; border-radius: 50%; background: radial-gradient(circle, rgba(0,113,227,0.4) 0%, transparent 70%); top: 50%; left: 50%; transform: translate(-50%, -50%); animation: pulse 4s ease-in-out infinite; }
        .screen-content { position: relative; z-index: 2; text-align: center; color: #fff; }
        .screen-icon { width: 72px; height: 72px; background: linear-gradient(135deg, #0071e3, #00c6ff); border-radius: 18px; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; font-size: 32px; box-shadow: 0 20px 40px rgba(0,113,227,0.5); }
        .screen-label { font-size: 22px; font-weight: 600; }
        .screen-sub { font-size: 13px; opacity: 0.5; margin-top: 6px; }

        .section { padding: 100px 24px; }
        .section-label { font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: var(--accent); text-transform: uppercase; text-align: center; margin-bottom: 14px; }
        .section-title { font-size: clamp(28px, 5vw, 52px); font-weight: 700; letter-spacing: -0.03em; text-align: center; max-width: 700px; margin: 0 auto 14px; line-height: 1.1; }
        .section-desc { font-size: 17px; color: var(--gray-mid); text-align: center; max-width: 500px; margin: 0 auto 64px; line-height: 1.6; font-weight: 300; }
        .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; max-width: 1100px; margin: 0 auto; }
        .feature-card { background: var(--gray-soft); border-radius: 20px; padding: 36px 32px; transition: transform 0.25s ease; }
        .feature-card:hover { transform: translateY(-4px); }
        .feature-icon { width: 52px; height: 52px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 26px; margin-bottom: 20px; }
        .fi-blue { background: #ddeeff; }
        .fi-purple { background: #eedeff; }
        .fi-green { background: #d6f5e3; }
        .fi-orange { background: #ffecd6; }
        .feature-name { font-size: 19px; font-weight: 600; margin-bottom: 10px; letter-spacing: -0.02em; }
        .feature-text { font-size: 14px; color: var(--gray-mid); line-height: 1.6; font-weight: 300; }

        .stats-section { background: var(--black); padding: 80px 24px; text-align: center; }
        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 40px; max-width: 800px; margin: 0 auto; }
        .stat-num { font-size: 48px; font-weight: 700; color: #fff; letter-spacing: -0.03em; }
        .stat-num span { color: var(--accent); }
        .stat-label { font-size: 13px; color: rgba(255,255,255,0.45); margin-top: 8px; }

        .testimonial-section { padding: 100px 24px; background: var(--gray-soft); }
        .testimonial-card { max-width: 680px; margin: 0 auto; background: #fff; border-radius: 24px; padding: 52px 48px; text-align: center; box-shadow: 0 4px 40px rgba(0,0,0,0.06); }
        .quote-mark { font-size: 72px; line-height: 0.5; color: var(--accent); font-family: Georgia, serif; margin-bottom: 24px; display: block; }
        .quote-text { font-size: 22px; font-weight: 400; line-height: 1.55; letter-spacing: -0.01em; margin-bottom: 32px; }
        .quote-author { display: flex; align-items: center; justify-content: center; gap: 12px; }
        .author-avatar { width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #0071e3, #00c6ff); display: flex; align-items: center; justify-content: center; font-size: 16px; color: #fff; font-weight: 600; }
        .author-name { font-size: 14px; font-weight: 600; }
        .author-role { font-size: 12px; color: var(--gray-mid); }

        .cta-section { padding: 120px 24px; text-align: center; background: linear-gradient(180deg, #fff 0%, #f0f4ff 100%); }
        .cta-title { font-size: clamp(32px, 5vw, 58px); font-weight: 700; letter-spacing: -0.04em; line-height: 1.1; margin-bottom: 20px; }
        .cta-sub { font-size: 19px; color: var(--gray-mid); margin-bottom: 40px; font-weight: 300; }

        footer { background: var(--black); color: rgba(255,255,255,0.5); padding: 40px 24px; text-align: center; font-size: 12px; }
        footer a { color: rgba(255,255,255,0.5); text-decoration: none; margin: 0 12px; }
        .footer-links { display: flex; justify-content: center; flex-wrap: wrap; gap: 4px; margin-bottom: 16px; }

        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.7; } 50% { transform: translate(-50%, -50%) scale(1.3); opacity: 0.4; } }
        .reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.8s ease, transform 0.8s ease; }
        .reveal.visible { opacity: 1; transform: translateY(0); }
      `}</style>

      <nav>
        <span className="nav-logo">◆ Lumina</span>
        <ul className="nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#stats">Números</a></li>
          <li><a href="#pricing">Pricing</a></li>
        </ul>
        <a className="nav-cta" href="#">Descargar ↓</a>
      </nav>

      <section className="hero">
        <p className="hero-eyebrow">Presentamos Lumina 3.0</p>
        <h1 className="hero-title">Diseñado para<br /><span>hacer más</span>.<br />Pensado para ti.</h1>
        <p className="hero-subtitle">Una experiencia completamente nueva. Más rápida, más inteligente y más hermosa que nunca.</p>
        <div className="hero-actions">
          <a className="btn-primary" href="#">Comenzar gratis</a>
          <a className="btn-secondary" href="#">Ver demo →</a>
        </div>
        <div className="hero-device">
          <div className="device-frame">
            <div className="device-screen">
              <div className="screen-glow"></div>
              <div className="screen-content">
                <div className="screen-icon">◆</div>
                <div className="screen-label">Lumina</div>
                <div className="screen-sub">Version 3.0 · Disponible ya</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="features">
        <p className="section-label reveal">Lo que hace diferente</p>
        <h2 className="section-title reveal">Creado con obsesión por el detalle.</h2>
        <p className="section-desc reveal">Cada función ha sido pensada para que tu flujo de trabajo se sienta natural, fluido e intuitivo.</p>
        <div className="features-grid">
          {[
            { icon: "⚡", color: "fi-blue", name: "Ultrarrápido", text: "Motor optimizado desde cero. Responde en milisegundos, sin importar la complejidad." },
            { icon: "🔒", color: "fi-purple", name: "Privacidad total", text: "Cifrado de extremo a extremo. Tus datos son tuyos, siempre. Sin rastreo." },
            { icon: "🤖", color: "fi-green", name: "IA integrada", text: "Aprende cómo trabajas y te anticipa. Como un asistente que siempre sabe qué necesitas." },
            { icon: "🎨", color: "fi-orange", name: "Diseño adaptivo", text: "Interfaz que se ajusta a ti. Modo oscuro, claro, y todo lo que esté en medio." },
          ].map((f) => (
            <div className="feature-card reveal" key={f.name}>
              <div className={`feature-icon ${f.color}`}>{f.icon}</div>
              <p className="feature-name">{f.name}</p>
              <p className="feature-text">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="stats-section" id="stats">
        <div className="stats-grid">
          {[
            { num: "40", unit: "M+", label: "Usuarios activos" },
            { num: "99", unit: ".9%", label: "Uptime garantizado" },
            { num: "180", unit: "+", label: "Países disponibles" },
            { num: "4.9", unit: "★", label: "Valoración promedio" },
          ].map((s) => (
            <div className="reveal" key={s.label}>
              <div className="stat-num">{s.num}<span>{s.unit}</span></div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="testimonial-section">
        <div className="testimonial-card reveal">
          <span className="quote-mark">"</span>
          <p className="quote-text">Lumina cambió completamente la manera en que trabajo. Es el único producto que uso todos los días y que nunca me decepciona.</p>
          <div className="quote-author">
            <div className="author-avatar">MR</div>
            <div>
              <p className="author-name">María Rodríguez</p>
              <p className="author-role">Product Designer · Spotify</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2 className="cta-title reveal">Empieza hoy.<br />Sin tarjeta de crédito.</h2>
        <p className="cta-sub reveal">14 días gratis. Cancela cuando quieras.</p>
        <div className="reveal">
          <a className="btn-primary" href="#" style={{ fontSize: 17, padding: "18px 36px" }}>Crear cuenta gratis</a>
        </div>
      </section>

      <footer>
        <div className="footer-links">
          {["Privacidad", "Términos", "Contacto", "Blog", "Carreras"].map((l) => (
            <a href="#" key={l}>{l}</a>
          ))}
        </div>
        <p>© 2025 Lumina Technologies, Inc. Todos los derechos reservados.</p>
      </footer>
    </>
  );
}