import {
  Database,
  SlidersHorizontal,
  GitMerge,
  Trophy,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const workflowSteps = [
  {
    number: "01",
    title: "Supplier data ingestion",
    description:
      "Connect multiple supplier feeds and import hotel and sightseeing inventory through structured data ingestion.",
    icon: Database,
    tags: ["CSV / JSON", "Supplier APIs"],
    visual: ["Supplier A", "Supplier B", "Supplier C"],
  },
  {
    number: "02",
    title: "Normalization & enrichment",
    description:
      "Clean inconsistent records, standardize attributes and enrich product information into a consistent format.",
    icon: SlidersHorizontal,
    tags: ["Standardization", "Data validation"],
    visual: ["Property names", "Locations", "Attributes"],
  },
  {
    number: "03",
    title: "AI matching & resolution",
    description:
      "Identify duplicate properties and equivalent experiences using intelligent matching and multiple comparison signals.",
    icon: GitMerge,
    tags: ["AI matching", "Deduplication"],
    visual: ["Record A", "Record B", "Unified entity"],
  },
  {
    number: "04",
    title: "Intelligent offer selection",
    description:
      "Compare eligible supplier offers and rank inventory using pricing, availability, booking conditions and reliability.",
    icon: Trophy,
    tags: ["Offer comparison", "Ranking"],
    visual: ["Compare offers", "Evaluate signals", "Best offer"],
  },
];

export default function HowItWorks() {
  return (
    <section className="how-it-works">

      {/* Heading */}
      <div className="how-heading">

        <span className="section-eyebrow">
          <Sparkles size={15} />
          HOW COPIA AI WORKS
        </span>

        <div className="how-heading-content">

          <h2>
            From fragmented data.
            <br />
            <span>To intelligent travel inventory.</span>
          </h2>

          <p>
            Copia AI transforms independent supplier records into
            structured, connected and intelligent inventory through
            one unified processing workflow.
          </p>

        </div>
      </div>

      {/* Workflow */}
      <div className="workflow-grid">

        {workflowSteps.map((step, index) => {
          const Icon = step.icon;

          return (
            <article className="workflow-card" key={step.number}>

              <div className="workflow-card-header">

                <span className="workflow-icon">
                  <Icon size={23} />
                </span>

                <span className="workflow-number">
                  {step.number}
                </span>

              </div>

              <div className="workflow-content">

                <h3>{step.title}</h3>

                <p>{step.description}</p>

                <div className="workflow-tags">
                  {step.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

              </div>

              {/* Step visualization */}
              <div className="workflow-visual">

                {step.visual.map((item, visualIndex) => (
                  <div
                    className={`workflow-visual-item ${
                      visualIndex === 2 ? "workflow-highlight" : ""
                    }`}
                    key={item}
                  >
                    <span>{item}</span>

                    {visualIndex === 2 && (
                      <CheckCircle2 size={15} />
                    )}
                  </div>
                ))}

              </div>

              <div className="workflow-footer">
                <span>Processing stage</span>

                {index !== 3 ? (
                  <ArrowRight size={17} />
                ) : (
                  <CheckCircle2 size={17} />
                )}
              </div>

            </article>
          );
        })}

      </div>

      {/* Bottom summary */}
      <div className="workflow-bottom">

        <div className="workflow-bottom-icon">
          <Sparkles size={21} />
        </div>

        <div>
          <strong>
            Four stages. One connected intelligence platform.
          </strong>

          <p>
            Every transformation preserves supplier identity,
            data provenance and explainable inventory decisions.
          </p>
        </div>

        <CheckCircle2 className="workflow-bottom-check" size={22} />

      </div>

    </section>
  );
}