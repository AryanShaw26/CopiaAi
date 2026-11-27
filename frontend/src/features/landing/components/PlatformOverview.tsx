import {
  Database,
  Network,
  ShieldCheck,
  ArrowRight,
  Layers3,
  Sparkles,
  GitMerge,
  Building2,
  CheckCircle2,
} from 'lucide-react';

const capabilities = [
  {
    icon: Database,
    number: '01',
    title: 'Multi-supplier unification',
    description:
      'Bring fragmented hotel and sightseeing inventory from multiple suppliers into one consistent, structured catalogue.',
    tags: ['Supplier feeds', 'Data normalization'],
  },
  {
    icon: GitMerge,
    number: '02',
    title: 'Intelligent entity resolution',
    description:
      'Identify duplicate properties, equivalent experiences and matching product variants using AI-assisted matching.',
    tags: ['AI matching', 'Entity resolution'],
  },
  {
    icon: ShieldCheck,
    number: '03',
    title: 'Trusted inventory intelligence',
    description:
      'Preserve data provenance, confidence scores and decision history to make inventory decisions transparent and auditable.',
    tags: ['Data provenance', 'Explainability'],
  },
];

const pipeline = [
  {
    icon: Building2,
    title: 'Supplier feeds',
    description: 'Raw inventory data',
  },
  {
    icon: Database,
    title: 'Normalization',
    description: 'Clean & structure',
  },
  {
    icon: Network,
    title: 'AI intelligence',
    description: 'Match & enrich',
  },
  {
    icon: Layers3,
    title: 'Canonical inventory',
    description: 'Trusted catalogue',
  },
];

export default function PlatformOverview() {
  return (
    <section id="platform" className="platform-overview">

      {/* Section heading */}
      <div className="platform-heading">

        <div className="section-eyebrow">
          <Sparkles size={15} />
          <span>THE COPIA AI PLATFORM</span>
        </div>

        <div className="platform-heading-content">
          <div>
            <h2>
              One intelligence layer.
              <br />
              <span>A trusted view of every travel product.</span>
            </h2>
          </div>

          <p>
            Copia AI transforms fragmented multi-supplier travel data
            into unified, enriched and trustworthy inventory.
            From supplier ingestion to intelligent product resolution,
            everything works through one connected intelligence layer.
          </p>
        </div>
      </div>

      {/* Capability cards */}
      <div className="platform-capabilities">

        {capabilities.map((item) => {
          const Icon = item.icon;

          return (
            <article className="platform-capability-card" key={item.number}>

              <div className="capability-card-top">
                <span className="capability-icon">
                  <Icon size={23} strokeWidth={1.8} />
                </span>

                <span className="capability-number">
                  {item.number}
                </span>
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="capability-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="capability-card-bottom">
                <span>Explore capability</span>
                <ArrowRight size={17} />
              </div>

            </article>
          );
        })}

      </div>

      {/* Platform pipeline */}
      <div className="platform-pipeline">

        <div className="pipeline-heading">
          <div>
            <span className="pipeline-eyebrow">HOW THE PLATFORM CONNECTS</span>
            <h3>From fragmented data to trusted inventory.</h3>
          </div>

          <p>
            A unified processing pipeline that turns independent
            supplier records into consistent canonical inventory.
          </p>
        </div>

        <div className="pipeline-flow">

          {pipeline.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="pipeline-step-wrapper" key={item.title}>

                <article className="pipeline-step">

                  <span className="pipeline-step-icon">
                    <Icon size={25} strokeWidth={1.8} />
                  </span>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>

                  {index === pipeline.length - 1 && (
                    <CheckCircle2
                      className="pipeline-complete-icon"
                      size={19}
                    />
                  )}

                </article>

                {index !== pipeline.length - 1 && (
                  <ArrowRight
                    className="pipeline-arrow"
                    size={20}
                  />
                )}

              </div>
            );
          })}

        </div>

        <div className="pipeline-footer">
          <span className="pipeline-status-dot" />
          <span>
            One connected intelligence layer for hotel and sightseeing inventory
          </span>
        </div>

      </div>

    </section>
  );
}