import {
  MapPin,
  Clock3,
  Ticket,
  Ship,
  CheckCircle2,
  Database,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

const supplierExperiences = [
  {
    supplier: "Supplier A",
    id: "EXP-1042",
    name: "Dubai Marina Sunset Cruise",
    duration: "90 minutes",
    price: "$45",
  },
  {
    supplier: "Supplier B",
    id: "EXP-2871",
    name: "Marina Evening Boat Tour",
    duration: "90 minutes",
    price: "$42",
  },
  {
    supplier: "Supplier C",
    id: "EXP-3918",
    name: "Dubai Marina Dhow Cruise",
    duration: "2 hours",
    price: "$55",
  },
];

const attributes: [string, string][] = [
  ["Experience category", "Cruise"],
  ["Duration", "Standardized"],
  ["Location", "Dubai Marina"],
  ["Language", "Verified"],
  ["Experience type", "Mapped"],
];

export default function SightseeingIntelligence() {
  return (
    <section className="sightseeing-section">

      {/* Section heading */}
      <div className="sightseeing-heading">
        <div>
          <span className="section-eyebrow">
            <MapPin size={15} />
            SIGHTSEEING INVENTORY INTELLIGENCE
          </span>

          <h2>
            Every attraction.
            <br />
            <span>One connected experience catalogue.</span>
          </h2>
        </div>

        <p>
          Copia AI connects sightseeing attractions and experiences
          across multiple suppliers, resolves duplicate listings and
          creates a consistent, enriched experience catalogue.
        </p>
      </div>

      {/* Main content */}
      <div className="sightseeing-grid">

        {/* Attraction profile */}
        <article className="sightseeing-panel attraction-panel">

          <div className="sightseeing-panel-header">
            <div>
              <span className="panel-label">
                UNIFIED ATTRACTION PROFILE
              </span>
              <h3>Dubai Marina</h3>
            </div>

            <span className="verified-badge">
              <CheckCircle2 size={14} />
              Verified
            </span>
          </div>

          {/* Attraction visual */}
          <div className="attraction-visual">

            <div className="marina-skyline">
              <div className="marina-sun" />

              <div className="marina-buildings">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>

              <div className="marina-water" />

              <div className="marina-boat">
                <Ship size={35} />
              </div>
            </div>

            <span className="attraction-location">
              <MapPin size={14} />
              Dubai, United Arab Emirates
            </span>

          </div>

          {/* Attraction information */}
          <div className="attraction-information">

            <div className="attraction-title-row">
              <div>
                <h3>Dubai Marina</h3>
                <p>
                  <MapPin size={13} />
                  Dubai, UAE
                </p>
              </div>

              <span className="experience-count">
                03 Experiences
              </span>
            </div>

            <p className="attraction-description">
              A unified attraction profile connecting sightseeing
              experiences and activities from multiple travel suppliers.
            </p>

            <div className="attraction-tags">
              <span><Ship size={13} /> Cruises</span>
              <span><Ticket size={13} /> Sightseeing</span>
              <span><Clock3 size={13} /> Tours</span>
            </div>

          </div>

          {/* Normalized attributes */}
          <div className="attraction-attributes">

            <div className="attributes-heading">
              <strong>Normalized attributes</strong>
              <ShieldCheck size={17} />
            </div>

            {attributes.map(([label, value]) => (
              <div className="attribute-row" key={label}>
                <span>{label}</span>
                <strong>
                  {value}
                  <CheckCircle2 size={14} />
                </strong>
              </div>
            ))}

          </div>

        </article>

        {/* Supplier experiences */}
        <article className="sightseeing-panel supplier-panel">

          <div className="sightseeing-panel-header">
            <div>
              <span className="panel-label">
                MULTI-SUPPLIER EXPERIENCE MAPPING
              </span>
              <h3>Connected experiences</h3>
            </div>

            <span className="source-count">
              03 SOURCES
            </span>
          </div>

          <div className="supplier-experience-list">

            <div className="supplier-list-heading">
              <Database size={16} />
              Incoming supplier experiences
            </div>

            {supplierExperiences.map((experience) => (
              <div className="supplier-experience" key={experience.id}>

                <div className="supplier-experience-icon">
                  <Ticket size={19} />
                </div>

                <div className="supplier-experience-info">
                  <strong>{experience.name}</strong>

                  <span>
                    {experience.supplier} · Record {experience.id}
                  </span>

                  <small>
                    <Clock3 size={12} />
                    {experience.duration}
                  </small>
                </div>

                <strong className="experience-price">
                  {experience.price}
                </strong>

              </div>
            ))}

            {/* Matching indicator */}
            <div className="experience-match">
              <span />
              <CheckCircle2 size={15} />
              <span />
              <strong>Related experience group identified</strong>
            </div>

            {/* Unified record */}
            <div className="unified-experience">

              <div className="unified-icon">
                <Database size={23} />
              </div>

              <div>
                <strong>Unified experience group</strong>
                <span>3 linked supplier experiences</span>
              </div>

              <CheckCircle2 size={20} />

            </div>

          </div>

          {/* AI information */}
          <div className="experience-intelligence">

            <div className="intelligence-icon">
              <Sparkles size={20} />
            </div>

            <div>
              <strong>AI-powered experience intelligence</strong>

              <p>
                Similar experiences are identified and grouped
                while preserving supplier-specific details,
                pricing and availability.
              </p>
            </div>

          </div>

        </article>

      </div>

      {/* Bottom information strip */}
      <div className="sightseeing-bottom-strip">

        <div className="strip-icon">
          <ShieldCheck size={22} />
        </div>

        <div>
          <strong>
            One attraction. Multiple experiences. One connected catalogue.
          </strong>

          <p>
            Every experience retains its supplier identity while
            benefiting from consistent attributes and traceable data.
          </p>
        </div>

        <ArrowUpRight size={21} className="strip-arrow" />

      </div>

    </section>
  );
}

