import {
  BookOpen,
  Code2,
  Workflow,
  CircleHelp,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const resources = [
  {
    number: "01",
    icon: BookOpen,
    title: "Platform Documentation",
    description:
      "Explore Copia AI's platform architecture, capabilities and inventory intelligence workflows.",
    tags: ["Platform overview", "Core concepts"],
    footer: "Platform knowledge",
  },
  {
    number: "02",
    icon: Code2,
    title: "API Reference",
    description:
      "Understand API structures, integration endpoints and data exchange workflows for supplier connectivity.",
    tags: ["API endpoints", "Integrations"],
    footer: "Developer resources",
  },
  {
    number: "03",
    icon: Workflow,
    title: "Integration Guides",
    description:
      "Learn how supplier feeds are connected, normalized, validated and transformed into unified inventory.",
    tags: ["Supplier onboarding", "Data workflows"],
    footer: "Implementation guides",
  },
  {
    number: "04",
    icon: CircleHelp,
    title: "Frequently Asked Questions",
    description:
      "Find answers about inventory management, entity resolution, supplier matching and platform capabilities.",
    tags: ["Platform FAQs", "Support"],
    footer: "Help and support",
  },
];

export default function ResourcesSection() {
  return (
    <section className="resources-section" id="resources">

      {/* Section heading */}
      <div className="resources-heading">

        <span className="section-eyebrow">
          <BookOpen size={15} />
          COPIA AI RESOURCES
        </span>

        <div className="resources-heading-content">

          <h2>
            Everything you need.
            <br />
            <span>One connected knowledge hub.</span>
          </h2>

          <p>
            Explore platform documentation, developer resources
            and integration guidance to understand how Copia AI
            connects and transforms travel inventory.
          </p>

        </div>

      </div>

      {/* Resource cards */}
      <div className="resources-grid">

        {resources.map((resource) => {
          const Icon = resource.icon;

          return (
            <article
              className="resource-card"
              key={resource.number}
            >

              {/* Card header */}
              <div className="resource-card-header">

                <span className="resource-icon">
                  <Icon size={23} />
                </span>

                <span className="resource-number">
                  {resource.number}
                </span>

              </div>

              {/* Card content */}
              <div className="resource-card-content">

                <h3>{resource.title}</h3>

                <p>{resource.description}</p>

              </div>

              {/* Tags */}
              <div className="resource-tags">

                {resource.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}

              </div>

              {/* Card footer */}
              <div className="resource-card-footer">

                <span>{resource.footer}</span>

                <ArrowUpRight size={19} />

              </div>

            </article>
          );
        })}

      </div>

      {/* Bottom information strip */}
      <div className="resources-bottom-strip">

        <div className="resources-strip-icon">
          <Sparkles size={21} />
        </div>

        <div className="resources-strip-content">

          <strong>
            Knowledge that connects the entire travel ecosystem.
          </strong>

          <p>
            Everything your team needs to understand,
            integrate and work with intelligent travel inventory.
          </p>

        </div>

        <ArrowUpRight
          size={21}
          className="resources-strip-arrow"
        />

      </div>

    </section>
  );
}