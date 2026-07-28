import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ChevronRight,
  Instagram,
  Menu,
  PackageCheck,
  ShieldCheck,
  Truck,
  X,
  Youtube,
} from "lucide-react";

const chassisCodes = ["ALL", "E46", "E90", "F20", "F30", "F80", "G20", "G80"];

const products = [
  { id: 1, name: "Carbon Fibre Intake System", fitment: ["F80", "F30"], price: "$649.00", type: "INTAKE" },
  { id: 2, name: "High-Flow Charge Pipe", fitment: ["F20", "F30"], price: "$289.00", type: "BOOST" },
  { id: 3, name: "Performance Downpipe", fitment: ["G20", "G80"], price: "$799.00", type: "EXHAUST" },
  { id: 4, name: "Billet Paddle Shifter Set", fitment: ["F80", "G80"], price: "$189.00", type: "INTERIOR" },
  { id: 5, name: "Stage 2 Intercooler", fitment: ["E90", "F30"], price: "$899.00", type: "COOLING" },
  { id: 6, name: "Forged Wheel Spacer Kit", fitment: ["E46", "E90", "F80"], price: "$219.00", type: "CHASSIS" },
  { id: 7, name: "Adjustable Coilover System", fitment: ["E46"], price: "$1,499.00", type: "SUSPENSION" },
  { id: 8, name: "Rear Diffuser — V2", fitment: ["G20"], price: "$579.00", type: "AERO" },
  { id: 9, name: "Turbo Inlet Upgrade", fitment: ["G80"], price: "$429.00", type: "BOOST" },
  { id: 10, name: "Track Brake Pad Set", fitment: ["F80", "G80"], price: "$399.00", type: "BRAKING" },
];

function Logo({ light = true }) {
  return (
    <a className={`logo ${light ? "logo--light" : ""}`} href="#top" aria-label="Ferocity Performance home">
      <span className="logo-mark" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="logo-type">
        <strong>FEROCITY</strong>
        <small>PERFORMANCE</small>
      </span>
    </a>
  );
}

function PartGraphic({ type, index }) {
  return (
    <div className="part-graphic" aria-label={`${type} product image placeholder`}>
      <span className="part-watermark">{String(index).padStart(2, "0")}</span>
      <svg viewBox="0 0 220 140" role="img" aria-hidden="true">
        <path d="M34 86 58 48h72l43 24-15 26-54 8-48-4Z" />
        <path d="M64 52 84 32h54l29 22" />
        <path d="M54 102 38 117h91l22-16" />
        <circle cx="72" cy="93" r="19" />
        <circle cx="144" cy="87" r="22" />
      </svg>
      <span className="placeholder-label">IMAGE PLACEHOLDER</span>
      <span className="part-type">{type}</span>
    </div>
  );
}

function App() {
  const [activeChassis, setActiveChassis] = useState("ALL");
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleProducts = useMemo(
    () => activeChassis === "ALL" ? products : products.filter((product) => product.fitment.includes(activeChassis)),
    [activeChassis],
  );

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <Logo />
        <nav className={menuOpen ? "nav nav--open" : "nav"} aria-label="Primary navigation">
          <a href="#shop" onClick={closeMenu}>Shop parts</a>
          <a href="#fitment" onClick={closeMenu}>Browse by BMW</a>
          <a href="#about" onClick={closeMenu}>Our story</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="header-cta" href="#shop">Shop now <ArrowRight size={16} /></a>
        <button
          className="menu-button"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-speedline hero-speedline--one" aria-hidden="true" />
          <div className="hero-speedline hero-speedline--two" aria-hidden="true" />
          <div className="hero-copy">
            <span className="eyebrow"><b>01</b> Engineered to provoke</span>
            <h1>UNLEASH<br /><em>THE BEAST.</em></h1>
            <p>Performance parts for BMW enthusiasts who refuse to leave power on the table.</p>
            <div className="hero-actions">
              <a className="button button--primary" href="#shop">Shop performance <ArrowRight size={18} /></a>
              <a className="text-link" href="#fitment">Find your BMW <ArrowDown size={17} /></a>
            </div>
          </div>
          <div className="hero-machine" aria-label="Stylised BMW performance car image placeholder">
            <span className="machine-note">HERO IMAGE PLACEHOLDER // REPLACE WITH BMW VEHICLE IMAGE</span>
            <div className="car-silhouette">
              <span className="car-roof" />
              <span className="car-body" />
              <span className="car-wheel car-wheel--front" />
              <span className="car-wheel car-wheel--rear" />
              <span className="car-light" />
            </div>
            <div className="machine-spec">
              <span>BMW // PLATFORM</span>
              <strong>M-POWER</strong>
            </div>
          </div>
          <div className="hero-stats">
            <div><strong>10+</strong><span>Curated upgrades</span></div>
            <div><strong>8</strong><span>BMW platforms</span></div>
            <div><strong>AU</strong><span>Owned & operated</span></div>
          </div>
          <div className="scroll-tag"><span>SCROLL TO IGNITE</span></div>
        </section>

        <section className="fitment-bar" id="fitment">
          <div className="fitment-intro">
            <span>FIND YOUR PLATFORM</span>
            <strong>SHOP BY CHASSIS</strong>
          </div>
          <div className="chassis-list">
            {chassisCodes.map((code) => (
              <button
                type="button"
                className={activeChassis === code ? "active" : ""}
                onClick={() => {
                  setActiveChassis(code);
                  if (code !== "ALL") document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" });
                }}
                key={code}
              >
                {code}
              </button>
            ))}
          </div>
        </section>

        <section className="shop-section section-pad" id="shop">
          <div className="section-heading">
            <div>
              <span className="eyebrow"><b>02</b> Upgrade the machine</span>
              <h2>FEATURED<br /><em>HARDWARE.</em></h2>
            </div>
            <div className="section-heading-aside">
              <p>Purpose-selected parts. Proven platforms. No weak links.</p>
              <span>{visibleProducts.length.toString().padStart(2, "0")} PRODUCTS // {activeChassis}</span>
            </div>
          </div>

          <div className="product-grid">
            {visibleProducts.map((product, index) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <PartGraphic type={product.type} index={index + 1} />
                  <span className="card-index">FP-{String(product.id).padStart(3, "0")}</span>
                </div>
                <div className="product-info">
                  <div className="fitment-tags">
                    {product.fitment.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <h3>{product.name}</h3>
                  <div className="product-bottom">
                    <strong>{product.price} <small>AUD</small></strong>
                    <a href="#shopify-link-placeholder" aria-label={`View ${product.name}`}>
                      View product <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {visibleProducts.length === 0 && <p className="empty-state">No placeholder products added for {activeChassis} yet.</p>}
        </section>

        <section className="about-section" id="about">
          <div className="about-visual">
            <div className="about-number">03</div>
            <span className="about-placeholder">BRAND / WORKSHOP IMAGE PLACEHOLDER</span>
            <div className="diagonal-word">FEROCITY</div>
          </div>
          <div className="about-copy">
            <span className="eyebrow"><b>03</b> Built by enthusiasts</span>
            <h2>NOT JUST FASTER.<br /><em>MORE ALIVE.</em></h2>
            <p className="lead">Ferocity Performance exists for the moment a great BMW becomes your BMW.</p>
            <p>We source sharp, reliable upgrades for drivers who care about feedback, function and the feeling behind the wheel. From street builds to track-focused machines, every part is here to move the platform forward.</p>
            <a className="button button--outline" href="#contact">Meet Ferocity <ArrowRight size={18} /></a>
          </div>
        </section>

        <section className="service-strip">
          <div><Truck /><span><strong>Australia-wide</strong> Fast tracked shipping</span></div>
          <div><ShieldCheck /><span><strong>Built with confidence</strong> Quality-selected parts</span></div>
          <div><PackageCheck /><span><strong>Fitment support</strong> Ask before you order</span></div>
        </section>

        <section className="newsletter">
          <span className="eyebrow"><b>04</b> Join the pursuit</span>
          <h2>GET THE DROP<br /><em>BEFORE IT DROPS.</em></h2>
          <form onSubmit={(event) => event.preventDefault()}>
            <label className="sr-only" htmlFor="email">Email address</label>
            <input id="email" type="email" placeholder="ENTER YOUR EMAIL" />
            <button type="submit" aria-label="Subscribe"><ArrowRight /></button>
          </form>
          <small>FORM PLACEHOLDER — CONNECT TO YOUR EMAIL PLATFORM</small>
        </section>
      </main>

      <footer id="contact">
        <div className="footer-main">
          <Logo />
          <p>BMW performance, without compromise.<br />Queensland, Australia.</p>
          <div className="footer-social">
            <a href="#instagram-placeholder" aria-label="Instagram"><Instagram /></a>
            <a href="#youtube-placeholder" aria-label="YouTube"><Youtube /></a>
          </div>
        </div>
        <div className="footer-links">
          <div>
            <strong>Navigate</strong>
            <a href="#shop">Shop all</a>
            <a href="#fitment">BMW fitment</a>
            <a href="#about">About us</a>
          </div>
          <div>
            <strong>Support</strong>
            <a href="#placeholder">Shipping</a>
            <a href="#placeholder">Returns</a>
            <a href="mailto:hello@ferocityperformance.com.au">Contact</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 FEROCITY PERFORMANCE</span>
          <span>PLACEHOLDER CONTENT // V1.0</span>
          <a href="#top">BACK TO TOP <ChevronRight size={14} /></a>
        </div>
      </footer>
    </div>
  );
}

export default App;
