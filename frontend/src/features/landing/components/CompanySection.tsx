import {
  Building2,
  Target,
  Compass,
  Network,
  ShieldCheck,
  Sparkles,
  Globe2,
  ArrowUpRight,
  Mail,
} from "lucide-react";

const companyPrinciples = [
  {
    icon: Network,
    number: "01",
    title: "Connected Intelligence",
    description:
      "Bring fragmented supplier data together into one consistent and intelligent travel inventory ecosystem.",
    tags: ["Unified data", "AI connectivity"],
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Trust & Transparency",
    description:
      "Preserve supplier identity, maintain data provenance and make inventory decisions more explainable.",
    tags: ["Data integrity", "Traceability"],
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Intelligent Decisions",
    description:
      "Transform complex inventory information into meaningful insights, better comparisons and smarter selections.",
    tags: ["AI matching", "Smart ranking"],
  },
];

export default function CompanySection() {
  return (
    <section id="company" className="company-section">

      {/* Heading */}
      <div className="company-heading">

        <div>
          <span className="section-eyebrow">
            <Building2 size={15} />
            ABOUT COPIA AI
          </span>

          <h2>
            Building a smarter travel ecosystem.
            <br />
            <span>One connected intelligence layer.</span>
          </h2>
        </div>

        <p>
          Copia AI brings intelligence to fragmented travel
          inventory, helping businesses connect suppliers,
          resolve duplicate records and make better
          inventory decisions.
        </p>

      </div>

      {/* Company overview */}
      <div className="company-overview-grid">

        <article className="company-overview-card">

          <div className="company-icon">
            <Target size={23} />
          </div>

          <span className="panel-label">OUR MISSION</span>

          <h3>
            Make travel inventory intelligent and connected.
          </h3>

          <p>
            Simplify the complexity of multi-supplier travel
            inventory through intelligent data processing,
            entity resolution and offer optimization.
          </p>

        </article>

        <article className="company-overview-card">

          <div className="company-icon">
            <Compass size={23} />
          </div>

          <span className="panel-label">OUR VISION</span>

          <h3>
            One trusted foundation for travel intelligence.
          </h3>

          <p>
            Create a connected travel ecosystem where
            consistent, enriched and trustworthy inventory
            powers better business decisions.
          </p>

        </article>

      </div>

      {/* Company principles */}
      <div className="company-principles-heading">

        <div>
          <span className="panel-label">
            WHAT DEFINES US
          </span>

          <h3>
            Intelligence built on the right principles.
          </h3>
        </div>

        <p>
          Three principles guide how Copia AI approaches
          travel inventory intelligence.
        </p>

      </div>

      <div className="company-principles-grid">

        {companyPrinciples.map((principle) => {
          const Icon = principle.icon;

          return (
            <article
              className="company-principle-card"
              key={principle.number}
            >

              <div className="company-principle-top">

                <div className="company-icon">
                  <Icon size={22} />
                </div>

                <span>{principle.number}</span>

              </div>

              <h3>{principle.title}</h3>

              <p>{principle.description}</p>

              <div className="company-tags">
                {principle.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="company-card-footer">
                <span>Our principles</span>
                <ArrowUpRight size={18} />
              </div>

            </article>
          );
        })}

      </div>

      {/* Bottom CTA */}
      <div className="company-cta">

        <div className="company-cta-icon">
          <Globe2 size={25} />
        </div>

        <div className="company-cta-content">

          <span className="panel-label">
            CONNECT WITH COPIA AI
          </span>

          <h3>
            Let's build a smarter travel ecosystem together.
          </h3>

          <p>
            Discover how connected inventory intelligence
            can transform your travel business.
          </p>

        </div>

        <div className="company-cta-actions">

          <button className="company-contact-button">
            <Mail size={16} />
            Contact us
            <ArrowUpRight size={16} />
          </button>

          <button className="company-access-button">
            Request access
            <ArrowUpRight size={16} />
          </button>

        </div>

      </div>

    </section>
  );
}