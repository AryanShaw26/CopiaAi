import {
  Network,
  Building2,
  MapPin,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  ArrowUpRight,
  GitMerge,
  Fingerprint,
  Layers3,
  CircleCheck,
} from "lucide-react";

const matchingRecords = [
  {
    supplier: "Supplier A",
    id: "HTL-1042",
    name: "Grand View Hotel",
    location: "Dubai Marina, UAE",
    category: "5-Star Hotel",
    attributes: "Premium Stay · Free Wi-Fi",
  },
  {
    supplier: "Supplier B",
    id: "HTL-2871",
    name: "Grandview Hotel",
    location: "Dubai Marina, UAE",
    category: "Luxury Hotel",
    attributes: "Premium Stay · Wi-Fi",
  },
];

const matchSignals = [
  { label: "Name similarity", value: "98%", width: "98%" },
  { label: "Location similarity", value: "100%", width: "100%" },
  { label: "Attribute similarity", value: "96%", width: "96%" },
  { label: "Category compatibility", value: "94%", width: "94%" },
];

const matchingCapabilities = [
  {
    icon: Fingerprint,
    title: "Identity resolution",
    description:
      "Recognize the same property or experience despite inconsistent supplier naming.",
  },
  {
    icon: Network,
    title: "Multi-signal matching",
    description:
      "Combine name, location and product attributes to identify potential duplicates.",
  },
  {
    icon: ShieldCheck,
    title: "Controlled consolidation",
    description:
      "Preserve source records, provenance and review history when creating canonical entities.",
  },
];

export default function AIMatchingDeduplication() {
  return (
    <section className="ai-matching-section">

      {/* Section heading */}
      <div className="ai-matching-heading">

        <div>
          <span className="section-eyebrow">
            <Network size={15} />
            AI MATCHING & DEDUPLICATION
          </span>

          <h2>
            Different supplier records.
            <br />
            <span>One intelligent identity.</span>
          </h2>
        </div>

        <p>
          Copia AI identifies duplicate hotels and equivalent sightseeing
          experiences across supplier catalogs using intelligent entity
          resolution, attribute comparison and explainable matching signals.
        </p>

      </div>

      {/* Main matching workspace */}
      <div className="ai-matching-grid">

        {/* Left panel */}
        <article className="ai-matching-panel">

          <div className="ai-panel-header">

            <div>
              <span className="ai-panel-label">
                INTELLIGENT ENTITY RESOLUTION
              </span>

              <h3>Supplier record comparison</h3>
            </div>

            <span className="ai-status-badge">
              <Sparkles size={13} />
              AI ANALYSIS
            </span>

          </div>

          {/* Supplier records */}
          <div className="matching-records-container">

            {matchingRecords.map((record, index) => (
              <div className="ai-source-record" key={record.id}>

                <div className="ai-source-record-top">

                  <div className="ai-record-icon">
                    <Building2 size={21} />
                  </div>

                  <span className="ai-record-source">
                    {record.supplier}
                  </span>

                </div>

                <div className="ai-record-details">

                  <h4>{record.name}</h4>

                  <span className="ai-record-id">
                    Record {record.id}
                  </span>

                  <div className="ai-record-meta">
                    <span>
                      <MapPin size={12} />
                      {record.location}
                    </span>

                    <span>{record.category}</span>
                  </div>

                  <div className="ai-record-attributes">
                    {record.attributes}
                  </div>

                </div>

                {index === 0 && (
                  <span className="ai-record-number">01</span>
                )}

                {index === 1 && (
                  <span className="ai-record-number">02</span>
                )}

              </div>
            ))}

          </div>

          {/* Match indicator */}
          <div className="ai-match-connector">

            <span />

            <div className="ai-match-connector-label">
              <GitMerge size={17} />
              Potential duplicate identified
            </div>

            <span />

          </div>

          {/* Unified entity */}
          <div className="ai-canonical-record">

            <div className="ai-canonical-icon">
              <Layers3 size={25} />
            </div>

            <div className="ai-canonical-details">

              <span>CANONICAL ENTITY</span>

              <h4>Grand View Hotel</h4>

              <p>
                2 linked supplier records
              </p>

            </div>

            <div className="ai-canonical-check">
              <CheckCircle2 size={23} />
            </div>

          </div>

          {/* Provenance note */}
          <div className="ai-provenance-note">

            <ShieldCheck size={17} />

            <p>
              Original supplier records remain traceable and
              independently accessible.
            </p>

          </div>

        </article>

        {/* Right panel */}
        <article className="ai-matching-panel ai-intelligence-panel">

          <div className="ai-panel-header">

            <div>
              <span className="ai-panel-label">
                MATCHING EXPLAINABILITY
              </span>

              <h3>Why these records match</h3>
            </div>

            <span className="ai-confidence-indicator">
              <CheckCircle2 size={14} />
              High similarity
            </span>

          </div>

          {/* Confidence visualization */}
          <div className="ai-confidence-card">

            <div className="ai-confidence-top">

              <div>
                <span>Illustrative match score</span>

                <h3>97.2%</h3>
              </div>

              <div className="ai-confidence-icon">
                <Sparkles size={25} />
              </div>

            </div>

            <div className="ai-confidence-track">
              <span />
            </div>

            <p>
              Combined matching signals indicate a strong candidate
              relationship. Final consolidation follows configured
              matching thresholds and review rules.
            </p>

          </div>

          {/* Matching signals */}
          <div className="ai-match-signals">

            <div className="ai-signals-heading">
              <strong>Matching signals</strong>
              <span>COMPARISON</span>
            </div>

            {matchSignals.map((signal) => (
              <div className="ai-signal-row" key={signal.label}>

                <div className="ai-signal-label">
                  <span>{signal.label}</span>
                  <strong>{signal.value}</strong>
                </div>

                <div className="ai-signal-track">
                  <span style={{ width: signal.width }} />
                </div>

              </div>
            ))}

          </div>

          {/* Intelligence features */}
          <div className="ai-matching-benefits">

            {matchingCapabilities.map((item) => {
              const Icon = item.icon;

              return (
                <div className="ai-benefit-row" key={item.title}>

                  <div className="ai-benefit-icon">
                    <Icon size={19} />
                  </div>

                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                  </div>

                  <CircleCheck size={16} className="ai-benefit-check" />

                </div>
              );
            })}

          </div>

        </article>

      </div>

      {/* Bottom strip */}
      <div className="ai-matching-bottom-strip">

        <div className="ai-bottom-icon">
          <ShieldCheck size={22} />
        </div>

        <div>
          <strong>
            One identity. Multiple sources. Complete traceability.
          </strong>

          <p>
            Intelligent deduplication creates unified inventory
            without losing supplier identity or meaningful product differences.
          </p>
        </div>

        <ArrowUpRight size={21} className="ai-bottom-arrow" />

      </div>

    </section>
  );
}