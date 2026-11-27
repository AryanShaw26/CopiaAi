import {
  Layers3,
  ArrowUpRight,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const footerLinks = [
  {
    title: "Platform",
    links: [
      { label: "Overview", href: "#platform" },
      { label: "Data Ingestion", href: "#ingestion" },
      { label: "Normalization", href: "#normalization" },
      { label: "AI Matching", href: "#matching" },
      { label: "Offer Selection", href: "#offers" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Hotel Intelligence", href: "#hotels" },
      { label: "Sightseeing Intelligence", href: "#sightseeing" },
      { label: "Entity Resolution", href: "#entity-resolution" },
      { label: "Supplier Comparison", href: "#supplier-comparison" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#resources" },
      { label: "API Reference", href: "#resources" },
      { label: "Integration Guides", href: "#resources" },
      { label: "FAQs", href: "#resources" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Copia AI", href: "#company" },
      { label: "Our Mission", href: "#company" },
      { label: "Our Vision", href: "#company" },
      { label: "Contact Us", href: "#company" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="copia-footer">

      {/* Top CTA */}
      <div className="footer-top-cta">

        <div className="footer-cta-icon">
          <Sparkles size={22} />
        </div>

        <div className="footer-cta-content">
          <span>THE FUTURE OF TRAVEL INVENTORY</span>

          <h3>
            Ready to connect your travel inventory?
          </h3>

          <p>
            Bring your suppliers, data and inventory
            intelligence together with Copia AI.
          </p>
        </div>

        <a href="#company" className="footer-cta-button">
          Get in touch
          <ArrowUpRight size={17} />
        </a>

      </div>

      {/* Main Footer */}
      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">

          <a href="#home" className="footer-logo">
            <div className="footer-logo-icon">
              <Layers3 size={25} />
            </div>

            <span>Copia AI</span>
          </a>

          <p>
            Unifying travel inventory through AI intelligence.
            Connect suppliers, resolve entities and make
            smarter inventory decisions.
          </p>

          <a href="#company" className="footer-contact-link">
            <Mail size={16} />
            Connect with Copia AI
            <ArrowUpRight size={15} />
          </a>

        </div>

        {/* Navigation columns */}
        <div className="footer-navigation">

          {footerLinks.map((group) => (
            <div className="footer-link-group" key={group.title}>

              <h4>{group.title}</h4>

              {group.links.map((link) => (
                <a
                  href={link.href}
                  key={link.label}
                >
                  {link.label}
                  <ArrowUpRight size={12} />
                </a>
              ))}

            </div>
          ))}

        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">

        <div className="footer-copyright">
          © 2026 Copia AI. All rights reserved.
        </div>

        <div className="footer-trust">
          <ShieldCheck size={15} />
          Trusted intelligence for travel inventory.
        </div>

        <div className="footer-bottom-links">
          <a href="#company">Company</a>
          <a href="#resources">Resources</a>
        </div>

      </div>

    </footer>
  );
}