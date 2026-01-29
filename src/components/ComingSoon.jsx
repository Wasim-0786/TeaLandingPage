import { useState } from "react";

export default function ComingSoon() {
  const [email, setEmail] = useState("");

  const crestSvg =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><circle cx='60' cy='60' r='56' fill='none' stroke='%23d4af37' stroke-width='3'/><circle cx='60' cy='60' r='46' fill='none' stroke='%23d4af37' stroke-width='1.5' opacity='0.6'/><path d='M60 28L68 44H52L60 28Z' fill='%23d4af37'/><path d='M44 52C44 44 52 40 60 40C68 40 76 44 76 52' fill='none' stroke='%23d4af37' stroke-width='2'/><text x='60' y='82' text-anchor='middle' font-size='10' letter-spacing='2' fill='%23d4af37'>ROYAL</text></svg>";

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Welcome to Royal Chai 👑\nWe’ll notify you at ${email}`);
    setEmail("");
  };

  return (
    <div className="page">
      <div className="bg-pattern" />
      <div className="glow glow-1" />
      <div className="glow glow-2" />

      <main className="hero">
        {/* SVG Crest Logo */}
        <div className="crest">
            <img src={crestSvg} alt="Royal Crest Logo" />
        </div>

        <h1 className="logo">ROYAL CHAI</h1>
        <p className="tagline">Brew the Royal Tradition</p>

        <div className="ornament" />

        <p className="description">
            Royal Chai is a premium instant chai tea premix inspired by the timeless
            recipes of royal Indian households. Rich aroma, balanced spices, and
            indulgent warmth — a taste of heritage in every sip.
        </p>

        <span className="badge">Launching Soon</span>

        <form className="signup" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email for royal access"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">Notify Me</button>
        </form>

        <div className="socials">
          <a href="#" aria-label="Instagram">◎</a>
          <a href="#" aria-label="Facebook">f</a>
          <a href="#" aria-label="Twitter">𝕏</a>
        </div>

        <footer>© 2026 Royal Chai. Crafted with heritage.</footer>
      </main>
    </div>
  );
}
