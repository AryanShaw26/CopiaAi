import {
  Database,
  GitMerge,
  Layers3,
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Workflow,
  BarChart3,
  CheckCircle2,
  Hotel,
  Network,
  FileCheck2,
} from 'lucide-react';

const capabilities = [
  {
    id: '01',
    title: 'Multi-supplier data ingestion',
    description:
      'Connect and process hotel and sightseeing inventory from multiple suppliers through structured data ingestion.',
    icon: Database,
    className: 'capability-large',
    tags: ['CSV / JSON', 'Supplier feeds'],
    visual: 'ingestion',
  },
  {
    id: '02',
    title: 'Intelligent normalization',
    description:
      'Standardize inconsistent supplier attributes into a consistent and structured inventory format.',
    icon: Workflow,
    className: 'capability-small',
    tags: ['Standardization', 'Validation'],
    visual: 'normalization',
  },
  {
    id: '03',
    title: 'AI entity matching',
    description:
      'Identify duplicate hotels, equivalent attractions and matching experiences across different supplier catalogues.',
    icon: GitMerge,
    className: 'capability-large',
    tags: ['Entity resolution', 'Deduplication'],
    visual: 'matching',
  },
  {
    id: '04',
    title: 'Canonical inventory',
    description:
      'Maintain unified golden records with linked supplier records and traceable source information.',
    icon: Layers3,
    className: 'capability-small',
    tags: ['Golden records', 'Data lineage'],
    visual: 'canonical',
  },
  {
    id: '05',
    title: 'Supplier offer comparison',
    description:
      'Compare equivalent supplier offers using pricing, availability and product attributes.',
    icon: BarChart3,
    className: 'capability-small',
    tags: ['Price comparison', 'Availability'],
    visual: 'comparison',
  },
  {
    id: '06',
    title: 'Intelligent listing ranking',
    description:
      'Rank matched inventory using configurable ranking signals and explainable selection criteria.',
    icon: ShieldCheck,
    className: 'capability-large',
    tags: ['Ranking signals', 'Explainability'],
    visual: 'ranking',
  },
];

function CapabilityVisual({ type }: { type: string }) {
  if (type === 'ingestion') {
    return (
      <div className="capability-visual ingestion-visual">
        <div className="visual-source">
          <Database size={20} />
          <span>Supplier feeds</span>
        </div>

        <div className="visual-connector">
          <ArrowRight size={17} />
        </div>

        <div className="visual-source">
          <FileCheck2 size={20} />
          <span>Structured data</span>
        </div>

        <div className="visual-connector">
          <ArrowRight size={17} />
        </div>

        <div className="visual-source visual-destination">
          <Layers3 size={20} />
          <span>Inventory</span>
        </div>
      </div>
    );
  }

  if (type === 'normalization') {
    return (
      <div className="capability-visual normalization-visual">
        <div className="normalization-row">
          <span>Hotel Name</span>
          <span>Normalized</span>
          <CheckCircle2 size={15} />
        </div>

        <div className="normalization-row">
          <span>Location</span>
          <span>Standardized</span>
          <CheckCircle2 size={15} />
        </div>

        <div className="normalization-row">
          <span>Attributes</span>
          <span>Validated</span>
          <CheckCircle2 size={15} />
        </div>
      </div>
    );
  }

  if (type === 'matching') {
    return (
      <div className="capability-visual matching-visual">
        <div className="matching-record">
          <div className="matching-record-icon">
            <Hotel size={19} />
          </div>
          <div>
            <strong>Grand View Hotel</strong>
            <span>Supplier A · Record 1042</span>
          </div>
        </div>

        <div className="matching-connection">
          <span />
          <span>Potential match</span>
          <span />
        </div>

        <div className="matching-record">
          <div className="matching-record-icon">
            <Hotel size={19} />
          </div>
          <div>
            <strong>Grandview Hotel</strong>
            <span>Supplier B · Record 2871</span>
          </div>
        </div>

        <div className="matching-result">
          <CheckCircle2 size={16} />
          <span>Unified entity candidate</span>
        </div>
      </div>
    );
  }

  if (type === 'canonical') {
    return (
      <div className="capability-visual canonical-visual">
        <Layers3 size={38} strokeWidth={1.5} />

        <div>
          <strong>Golden Record</strong>
          <span>Multiple linked supplier records</span>
        </div>
      </div>
    );
  }

  if (type === 'comparison') {
    return (
      <div className="capability-visual comparison-visual">
        <div>
          <span>Supplier A</span>
          <strong>$120</strong>
        </div>

        <div className="comparison-highlight">
          <span>Supplier B</span>
          <strong>$108</strong>
          <small>Illustrative best price</small>
        </div>

        <div>
          <span>Supplier C</span>
          <strong>$135</strong>
        </div>
      </div>
    );
  }

  return (
    <div className="capability-visual ranking-visual">
      <div className="ranking-item">
        <span>01</span>
        <strong>Best matching offer</strong>
        <ArrowUpRight size={16} />
      </div>

      <div className="ranking-item">
        <span>02</span>
        <strong>Alternative offer</strong>
        <ArrowUpRight size={16} />
      </div>

      <div className="ranking-item">
        <span>03</span>
        <strong>Other matched offer</strong>
        <ArrowUpRight size={16} />
      </div>
    </div>
  );
}

export default function CoreCapabilities() {
  return (
    <section id="solutions" className="core-capabilities">

      <div className="capabilities-heading">

        <div className="section-eyebrow">
          <Network size={15} />
          <span>WHAT COPIA AI CAN DO</span>
        </div>

        <div className="capabilities-heading-content">
          <h2>
            Intelligence across
            <br />
            <span>every layer of inventory.</span>
          </h2>

          <p>
            From ingesting fragmented supplier feeds to resolving
            entities and ranking offers, Copia AI brings every
            essential inventory intelligence capability together.
          </p>
        </div>

      </div>

      <div className="capabilities-bento">

        {capabilities.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.id}
              className={`capability-bento-card ${item.className}`}
            >

              <div className="capability-card-header">

                <span className="capability-main-icon">
                  <Icon size={22} strokeWidth={1.8} />
                </span>

                <span className="capability-card-number">
                  {item.id}
                </span>

              </div>

              <div className="capability-card-content">

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="capability-card-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

              </div>

              <CapabilityVisual type={item.visual} />

              <div className="capability-card-footer">
                <span>Explore capability</span>
                <ArrowUpRight size={17} />
              </div>

            </article>
          );
        })}

      </div>

      <div className="capabilities-bottom-note">
        <div className="capabilities-note-icon">
          <Layers3 size={19} />
        </div>

        <p>
          Six connected capabilities. One unified travel inventory
          intelligence platform.
        </p>

      </div>

    </section>
  );
}