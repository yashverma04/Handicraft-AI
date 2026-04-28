import React, { useEffect, useState } from "react";
import Header from "../Header";
import Footer from "../Footer";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faRobot,
  faComments,
  faBoxOpen,
  faBell,
  faUserTie,
  faIndustry,
  faGlobe,
  faFileInvoice,
  faHeart,
  faCheckCircle,
  faChartLine,
  faClock,
  faGlobeAsia,
  faChevronDown,
  faChevronUp,
  faBrain,
  faClipboardCheck,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
import "./Handicraft.css";

const services = [
  { icon: faComments, title: "Instant Buyer Reply Automation", short: "Auto-reply to website, WhatsApp, Instagram & email inquiries within seconds — even after hours.", detail: "AI instantly reads buyer messages and sends relevant replies, ensuring no inquiry is missed and response time is always fast. It works 24/7 across all platforms, helping you capture every potential lead without delay.", feature: true },
  { icon: faBoxOpen, title: "Auto Catalog Sending", short: "Send the right product catalog and price list instantly without manual effort.", detail: "System identifies buyer interest and automatically shares the correct catalog, saving time and improving communication. It ensures buyers always receive accurate and relevant product information instantly." },
  { icon: faBell, title: "Automated Buyer Follow-Ups", short: "Smart follow-ups via WhatsApp & email to improve conversion rates.", detail: "Automated reminders and follow-ups keep buyers engaged, increasing the chances of converting inquiries into orders. This helps you maintain consistent communication without manual effort." },
  { icon: faUserTie, title: "AI Lead Management", short: "Track all inquiries, interests & follow-ups in one organized system.", detail: "All leads are captured and tracked with status and history, giving full visibility and control over your sales pipeline. This ensures no lead is lost and follow-ups are always on time." },
  { icon: faIndustry, title: "Inventory & Production Automation", short: "Manage stock, raw materials & artisan tasks with real-time dashboards.", detail: "Real-time tracking and alerts help you manage stock and production efficiently, avoiding confusion and delays. This ensures smoother operations and better planning." },
  { icon: faGlobe, title: "Export Sales Automation", short: "Reach international buyers with multi-language outreach.", detail: "We help you reach global buyers and automate communication, making it easier to expand your business internationally. This reduces effort while increasing global opportunities." },
  { icon: faFileInvoice, title: "Document Generation", short: "Invoices, packing lists & export docs in minutes with zero errors.", detail: "Documents are automatically created using order data, reducing manual work and eliminating errors. This saves hours of effort and ensures accuracy every time." },
  { icon: faHeart, title: "Customer Retention", short: "Order updates, repeat-purchase reminders & engagement campaigns.", detail: "Automated campaigns and reminders help you stay connected with past customers and increase repeat business. This builds long-term relationships and improves customer loyalty." },
];

const challenges = [
  { title: "Inconsistent Sales & Missed Opportunities", text: "Many businesses face irregular orders and depend on exhibitions or middlemen, while delayed responses often lead to lost buyers." },
  { title: "No Proper Follow-Up System", text: "Leads from trade fairs, WhatsApp, or social media are not followed up properly, and old customer data remains unused." },
  { title: "Manual Catalog & Communication Work", text: "Sending catalogs and product details manually takes hours, leading to missed inquiries and repetitive work." },
  { title: "Weak Online & Brand Presence", text: "Poor product presentation, weak social media strategy, and lack of SEO visibility reduce customer trust and discovery." },
  { title: "Inventory & Production Confusion", text: "Stock is managed manually, making it difficult to track availability, raw materials, and artisan work efficiently." },
  { title: "Export & Documentation Delays", text: "Businesses struggle with slow communication, unclear pricing, and time-consuming document preparation." },
  { title: "Too Many Buyer Update Calls", text: "Customers frequently ask for order status due to lack of automated updates." },
];

const aiHelps = [
  "Instant replies to every buyer inquiry",
  "Automatic catalog and product sharing",
  "Scheduled follow-ups without manual effort",
  "Centralized CRM for lead tracking",
  "Real-time inventory and production visibility",
  "Quick document generation",
  "Smooth global communication",
];

const results = [
  { icon: faChartLine, value: "30–50%", label: "More Orders" },
  { icon: faClipboardCheck, value: "60–80%", label: "Less Manual Work" },
  { icon: faGlobeAsia, value: "Global", label: "Business Growth" },
];

const flow = [
  { num: "01", icon: faBrain, title: "AI understands requirement", desc: "Context parsed, intent classified, priority set." },
  { num: "02", icon: faBoxOpen, title: "Catalog sent automatically", desc: "Right products, right price list, instantly shared." },
  { num: "03", icon: faBell, title: "Follow-ups triggered", desc: "Timed reminders keep the buyer warm & engaged." },
  { num: "04", icon: faFileInvoice, title: "Order confirmed + docs generated", desc: "Invoices, packing lists and exports produced automatically." },
];

const Handicraft = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [activeChallenge, setActiveChallenge] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <>
      <Header />

      {/* ======================= HERO ======================= */}
      <section className="hc2-hero">
        <div className="container hc2-hero-container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7" data-aos="fade-right" data-aos-duration="1100">
              <span className="hc2-tag">
                <span className="hc2-tag-dot"></span> AI Automation for Handicraft Businesses
              </span>
              <h1 className="hc2-hero-title">
                Helping Handicraft Businesses<br />
                Grow with <span className="hc2-ink">AI Automation</span>
              </h1>
              <p className="hc2-hero-lede">
                We help handicraft businesses get more buyers, automate routine work,
                improve follow-ups, and grow faster with smart AI-powered systems.
                From inquiry handling to catalogs, follow-ups, inventory, and export
                processes, we build solutions that save time and increase sales.
              </p>
              <div className="hc2-hero-cta">
                <NavLink to="/RequestForDemo" className="hc2-btn hc2-btn-solid">
                  Talk to Expert <FontAwesomeIcon icon={faArrowRight} />
                </NavLink>
                {/* <a href="#hc2-services" className="hc2-btn hc2-btn-link">
                  Explore Services →
                </a> */}
              </div>

              <div className="hc2-hero-marquee">
                <span>24/7 Replies</span>
                <span>·</span>
                <span>Auto Catalogs</span>
                <span>·</span>
                <span>Smart Follow-ups</span>
                <span>·</span>
                <span>Global Buyers</span>
              </div>
            </div>

            {/* HERO BENTO */}
            <div className="col-lg-5 d-none d-lg-block" data-aos="fade-left" data-aos-duration="1100">
              <div className="hc2-hero-bento">
                <div className="hc2-bento hc2-bento-lg">
                  <FontAwesomeIcon icon={faRobot} />
                  <h4>AI Replies</h4>
                  <p>Respond in seconds, 24/7</p>
                </div>
                <div className="hc2-bento hc2-bento-sm hc2-bento-dark">
                  <FontAwesomeIcon icon={faChartLine} />
                  <h4>+50%</h4>
                  <p>Orders</p>
                </div>
                <div className="hc2-bento hc2-bento-sm hc2-bento-green">
                  <FontAwesomeIcon icon={faGlobe} />
                  <h4>Global</h4>
                  <p>Reach</p>
                </div>
                <div className="hc2-bento hc2-bento-md">
                  <FontAwesomeIcon icon={faClock} />
                  <h4>20+ hrs saved</h4>
                  <p>every single week</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= SERVICES — BENTO ======================= */}
      <section id="hc2-services" className="hc2-section hc2-services">
        <div className="container">
          <div className="hc2-head">
            <div>
              <span className="hc2-eyebrow">— Our Services</span>
              <h2 className="hc2-display">
                Smart AI Solutions for <em>Handicraft</em> Businesses
              </h2>
            </div>
            <p className="hc2-head-sub">
              Ten interconnected capabilities that cover every stage — from first inquiry
              to repeat customer.
            </p>
          </div>

          <div className="hc2-bento-grid">
            {services.map((s, i) => (
              <div
                key={i}
                className={`hc2-service ${s.feature ? "hc2-service-feature" : ""} ${openIndex === i ? "is-open" : ""}`}
              >
                <div className="hc2-service-num">{String(i + 1).padStart(2, "0")}</div>
                <div className="hc2-service-icon">
                  <FontAwesomeIcon icon={s.icon} />
                </div>
                <h4>{s.title}</h4>
                <p className="hc2-service-short">{s.short}</p>

                <button
                  type="button"
                  className="hc2-service-more"
                  onClick={() => toggle(i)}
                  aria-expanded={openIndex === i}
                >
                  <span>{openIndex === i ? "Show Less" : "Know More"}</span>
                  <FontAwesomeIcon icon={openIndex === i ? faChevronUp : faChevronDown} />
                </button>

                <div className="hc2-service-detail">
                  <p>{s.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= CHALLENGES — split list ======================= */}
      <section className="hc2-section hc2-challenges">
        <div className="container">
          <div className="hc2-head hc2-head-center">
            <span className="hc2-eyebrow">— Challenges We Solve</span>
            <h2 className="hc2-display">Problems Handicraft <em>Businesses Face</em></h2>
          </div>

          <div className="row hc2-challenge-split g-0">
            <div className="col-lg-5">
              <ul className="hc2-challenge-list">
                {challenges.map((c, i) => (
                  <li
                    key={i}
                    className={activeChallenge === i ? "is-active" : ""}
                    onMouseEnter={() => setActiveChallenge(i)}
                    onClick={() => setActiveChallenge(i)}
                  >
                    <span className="hc2-chal-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="hc2-chal-title">{c.title}</span>
                    <FontAwesomeIcon icon={faArrowRight} className="hc2-chal-arrow" />
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-lg-7">
              <div className="hc2-challenge-panel">
                <span className="hc2-chal-panel-num">
                  {String(activeChallenge + 1).padStart(2, "0")}
                </span>
                <h3>{challenges[activeChallenge].title}</h3>
                <p>{challenges[activeChallenge].text}</p>
                <div className="hc2-chal-panel-meta">
                  <FontAwesomeIcon icon={faPlus} /> solved by our AI automation
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= HOW AI HELPS ======================= */}
      <section className="hc2-section hc2-help">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <span className="hc2-eyebrow">— How It Helps</span>
              <h2 className="hc2-display">
                Smart Systems That <em>Automate</em> Your Business
              </h2>
              <p className="hc2-help-lede">
                One connected platform handling inquiries, follow-ups, catalogs, inventory,
                and documentation — so you focus on craft and growth.
              </p>
              <div className="hc2-result-pill">
                <FontAwesomeIcon icon={faCheckCircle} />
                Less manual work · More sales · Better experience
              </div>
            </div>
            <div className="col-lg-7">
              <ul className="hc2-help-list">
                {aiHelps.map((item, i) => (
                  <li key={i} style={{ animationDelay: `${i * 0.05}s` }}>
                    <span className="hc2-help-n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="hc2-help-text">{item}</span>
                    <span className="hc2-help-check">
                      <FontAwesomeIcon icon={faCheckCircle} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= RESULTS — marquee band ======================= */}
      <section className="hc2-section hc2-results">
        <div className="container">
          <div className="hc2-head hc2-head-center">
            <span className="hc2-eyebrow hc2-eyebrow-light">— Real Business Impact</span>
            <h2 className="hc2-display hc2-display-light">
              Results You Can <em className="hc2-em-light">Expect</em>
            </h2>
          </div>

          <div className="hc2-result-strip">
            {results.map((r, i) => (
              <div className="hc2-result-item" key={i}>
                <FontAwesomeIcon icon={r.icon} className="hc2-result-icon" />
                <h3>{r.value}</h3>
                <p>{r.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= HOW IT WORKS — zigzag timeline ======================= */}
      <section className="hc2-section hc2-flow">
        <div className="container">
          <div className="hc2-head hc2-head-center">
            <span className="hc2-eyebrow">— How It Works</span>
            <h2 className="hc2-display">The Simple <em>Automation Flow</em></h2>
          </div>

          <div className="hc2-flow-timeline">
            <span className="hc2-flow-spine" aria-hidden="true"></span>
            {flow.map((f, i) => (
              <div className={`hc2-flow-row ${i % 2 === 0 ? "is-left" : "is-right"}`} key={i}>
                <div className="hc2-flow-card">
                  <div className="hc2-flow-card-head">
                    <FontAwesomeIcon icon={f.icon} />
                    <span>{f.num}</span>
                  </div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
                <span className="hc2-flow-dot" aria-hidden="true"></span>
                <div className="hc2-flow-spacer" aria-hidden="true"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= FINAL CTA — diagonal ======================= */}
      <section className="hc2-cta-section">
        <div className="container">
          <div className="hc2-cta">
            <div className="hc2-cta-inner">
              <span className="hc2-eyebrow hc2-eyebrow-light">— Let's Start</span>
              <h2 className="hc2-display hc2-display-light">
                Ready to Grow Your <em className="hc2-em-light">Handicraft Business?</em>
              </h2>
              <p>
                Automate your sales, operations, and customer communication with AI —
                and watch your business scale globally.
              </p>
              <div className="hc2-cta-actions">
                <NavLink to="/ContactUs" className="hc2-btn hc2-btn-outline-light">
                  Talk to Our Team
                </NavLink>
                <NavLink to="/RequestForDemo" className="hc2-btn hc2-btn-outline-light">
                  Start Automation Today
                </NavLink>
              </div>
              <p className="hc2-cta-final">
                We help handicraft businesses get more buyers, automate operations, and grow globally using AI.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Handicraft;
