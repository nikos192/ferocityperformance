import { useMemo, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Instagram,
  Menu,
  PackageCheck,
  ShieldCheck,
  Truck,
  X,
  Youtube,
} from "lucide-react";

const chassisCodes = ["All models", "E46", "E90", "F20", "F30", "F80", "G20", "G80"];

const products = [
  { id: 1, name: "Carbon Fibre Intake System", fitment: ["F80", "F30"], price: "$649.00", category: "Intake" },
  { id: 2, name: "High-Flow Charge Pipe", fitment: ["F20", "F30"], price: "$289.00", category: "Boost" },
  { id: 3, name: "Performance Downpipe", fitment: ["G20", "G80"], price: "$799.00", category: "Exhaust" },
  { id: 4, name: "Billet Paddle Shifter Set", fitment: ["F80", "G80"], price: "$189.00", category: "Interior" },
  { id: 5, name: "Stage 2 Intercooler", fitment: ["E90", "F30"], price: "$899.00", category: "Cooling" },
  { id: 6, name: "Forged Wheel Spacer Kit", fitment: ["E46", "E90", "F80"], price: "$219.00", category: "Chassis" },
  { id: 7, name: "Adjustable Coilover System", fitment: ["E46"], price: "$1,499.00", category: "Suspension" },
  { id: 8, name: "Rear Diffuser — V2", fitment: ["G20"], price: "$579.00", category: "Aero" },
  { id: 9, name: "Turbo Inlet Upgrade", fitment: ["G80"], price: "$429.00", category: "Boost" },
  { id: 10, name: "Track Brake Pad Set", fitment: ["F80", "G80"], price: "$399.00", category: "Braking" },
];

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Ferocity Performance home">
      <span className="logo-symbol" aria-hidden="true"><i /><i /></span>
      <span><strong>FEROCITY</strong><small>PERFORMANCE</small></span>
    </a>
  );
}

function ProductPlaceholder({ category, number }) {
  return (
    <div className="product-placeholder" aria-label={`${category} product image placeholder`}>
      <span className="placeholder-category">{category}</span>
      <span className="placeholder-number">{String(number).padStart(2, "0")}</span>
      <svg viewBox="0 0 300 210" aria-hidden="true">
        <path d="M77 138c23-44 40-70 78-76 29-5 56 9 70 34l-17 39-69 24-62-21Z" />
        <path d="M104 103c33 17 69 22 106 15M126 78l15 75M76 138l-26 17h87" />
      </svg>
      <span className="placeholder-note">Product image placeholder</span>
    </div>
  );
}

export default function App() {
  const [activeChassis, setActiveChassis] = useState("All models");
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleProducts = useMemo(
    () => activeChassis === "All models"
      ? products
      : products.filter((product) => product.fitment.includes(activeChassis)),
    [activeChassis],
  );

  return (
    <div id="top">
      <div className="announcement">Complimentary Australia-wide shipping on orders over $250</div>
      <header>
        <Logo />
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Primary navigation">
          <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
          <a href="#models" onClick={() => setMenuOpen(false)}>BMW models</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>Our approach</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <a className="header-link" href="#shop">Explore collection <ArrowRight size={16} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="overline">BMW performance, considered.</p>
            <h1>Engineered for<br />the drive.</h1>
            <p className="hero-lead">A curated collection of performance upgrades for BMW drivers who value quality, fitment and a more connected experience.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#shop">Shop performance parts <ArrowRight size={17} /></a>
              <a className="secondary-link" href="#models">Find your model <ChevronDown size={16} /></a>
            </div>
          </div>
          <div className="hero-visual" aria-label="BMW hero image placeholder">
            <span className="image-label">Hero image placeholder · Replace with BMW photography</span>
            <div className="car">
              <span className="car-cabin" />
              <span className="car-shell" />
              <span className="wheel wheel-one" />
              <span className="wheel wheel-two" />
              <span className="headlight" />
            </div>
            <span className="hero-caption">Precision / Performance / BMW</span>
          </div>
        </section>

        <section className="model-browser" id="models">
          <div className="model-copy">
            <p className="overline">Find your fitment</p>
            <h2>Shop by chassis</h2>
          </div>
          <div className="model-options">
            {chassisCodes.map((code) => (
              <button
                type="button"
                className={activeChassis === code ? "active" : ""}
                onClick={() => {
                  setActiveChassis(code);
                  document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" });
                }}
                key={code}
              >
                {code}
              </button>
            ))}
          </div>
        </section>

        <section className="shop" id="shop">
          <div className="section-intro">
            <div>
              <p className="overline">The collection</p>
              <h2>Performance essentials</h2>
            </div>
            <p>Selected upgrades for modern and classic BMW platforms. Every product listing is ready to connect to your Shopify checkout.</p>
          </div>

          <div className="result-row">
            <span>{activeChassis}</span>
            <span>{visibleProducts.length} products</span>
          </div>

          <div className="product-grid">
            {visibleProducts.map((product, index) => (
              <article className="product-card" key={product.id}>
                <a href="#shopify-product-placeholder" aria-label={`View ${product.name}`}>
                  <ProductPlaceholder category={product.category} number={index + 1} />
                </a>
                <div className="product-details">
                  <div className="fitments">{product.fitment.join(" · ")}</div>
                  <h3><a href="#shopify-product-placeholder">{product.name}</a></h3>
                  <div className="product-meta">
                    <span>{product.price} AUD</span>
                    <a href="#shopify-product-placeholder">View product <ArrowRight size={15} /></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-image" aria-label="Workshop image placeholder">
            <span>Workshop image placeholder</span>
          </div>
          <div className="about-content">
            <p className="overline">Our approach</p>
            <h2>Performance without compromise.</h2>
            <p className="about-lead">Ferocity Performance was created for BMW owners who expect more from every component they fit.</p>
            <p>We focus on quality parts, considered fitment and straightforward support. Whether you are refining a daily driver or developing a focused weekend car, our aim is simple: help you build a BMW that feels distinctly yours.</p>
            <a className="secondary-link" href="#contact">More about Ferocity <ArrowRight size={16} /></a>
          </div>
        </section>

        <section className="service-row">
          <div><Truck /><span><strong>Australia-wide delivery</strong>Tracked and carefully packed</span></div>
          <div><ShieldCheck /><span><strong>Selected for quality</strong>Parts we are proud to supply</span></div>
          <div><PackageCheck /><span><strong>Fitment support</strong>Guidance before you order</span></div>
        </section>

        <section className="newsletter">
          <div>
            <p className="overline">Ferocity journal</p>
            <h2>New products. Build inspiration. No noise.</h2>
          </div>
          <div>
            <form onSubmit={(event) => event.preventDefault()}>
              <label className="sr-only" htmlFor="email">Email address</label>
              <input id="email" type="email" placeholder="Your email address" />
              <button type="submit">Subscribe</button>
            </form>
            <small>Form placeholder · Connect to your email platform</small>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="footer-top">
          <div><Logo /><p>Purposeful upgrades for BMW enthusiasts.<br />Queensland, Australia.</p></div>
          <div className="footer-column"><strong>Shop</strong><a href="#shop">All products</a><a href="#models">Shop by model</a><a href="#placeholder">New arrivals</a></div>
          <div className="footer-column"><strong>Support</strong><a href="#placeholder">Shipping</a><a href="#placeholder">Returns</a><a href="mailto:hello@ferocityperformance.com.au">Contact</a></div>
          <div className="socials"><a href="#instagram-placeholder" aria-label="Instagram"><Instagram /></a><a href="#youtube-placeholder" aria-label="YouTube"><Youtube /></a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Ferocity Performance</span><span>Privacy</span><span>Terms</span></div>
      </footer>
    </div>
  );
}
