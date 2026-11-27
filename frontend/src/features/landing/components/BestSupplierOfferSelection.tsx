import {
  ArrowUpRight,
  BadgeCheck,
  BedDouble,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  Wallet,
} from "lucide-react";

const supplierOffers = [
  {
    supplier: "Supplier A",
    id: "OFR-1042",
    price: "$120",
    cancellation: "Free cancellation",
    payment: "Pay at property",
    availability: "Available",
    reliability: "96%",
    recommended: false,
  },
  {
    supplier: "Supplier B",
    id: "OFR-2871",
    price: "$108",
    cancellation: "Free cancellation",
    payment: "Pay at property",
    availability: "Available",
    reliability: "98%",
    recommended: true,
  },
  {
    supplier: "Supplier C",
    id: "OFR-3918",
    price: "$135",
    cancellation: "Non-refundable",
    payment: "Prepayment",
    availability: "Available",
    reliability: "93%",
    recommended: false,
  },
];

const selectionFactors = [
  {
    icon: Wallet,
    label: "Price competitiveness",
    description: "Best eligible price",
    status: "Optimized",
  },
  {
    icon: ShieldCheck,
    label: "Supplier reliability",
    description: "Historical performance",
    status: "Verified",
  },
  {
    icon: CalendarDays,
    label: "Availability",
    description: "Confirmed inventory",
    status: "Available",
  },
  {
    icon: CreditCard,
    label: "Booking conditions",
    description: "Flexible payment terms",
    status: "Preferred",
  },
];

export default function BestSupplierOfferSelection() {
  return (
    <section className="offer-selection-section">

      {/* Section heading */}
      <div className="offer-selection-heading">
        <div>
          <span className="section-eyebrow">
            <TrendingDown size={15} />
            BEST SUPPLIER OFFER SELECTION
          </span>

          <h2>
            The best offer.
            <br />
            <span>Not just the lowest price.</span>
          </h2>
        </div>

        <p>
          Copia AI compares equivalent supplier offers across pricing,
          availability, cancellation policies and supplier reliability
          to identify the most suitable booking option.
        </p>
      </div>

      {/* Main comparison layout */}
      <div className="offer-selection-grid">

        {/* Supplier comparison */}
        <article className="offer-panel comparison-panel">

          <div className="offer-panel-header">
            <div>
              <span className="panel-label">
                MULTI-SUPPLIER OFFER COMPARISON
              </span>
              <h3>Compare available offers</h3>
            </div>

            <span className="offer-count">
              03 OFFERS
            </span>
          </div>

          {/* Product context */}
          <div className="offer-product-context">
            <div className="offer-product-icon">
              <BedDouble size={22} />
            </div>

            <div className="offer-product-info">
              <strong>Grand View Hotel</strong>
              <span>
                <CalendarDays size={13} />
                15 Dec – 16 Dec · 2 Guests
              </span>
              <small>Deluxe Room · Room only</small>
            </div>

            <span className="comparable-badge">
              <CheckCircle2 size={13} />
              Comparable
            </span>
          </div>

          {/* Supplier offers */}
          <div className="supplier-offer-list">

            {supplierOffers.map((offer) => (
              <div
                className={`supplier-offer ${
                  offer.recommended ? "recommended-offer" : ""
                }`}
                key={offer.id}
              >

                <div className="supplier-offer-top">

                  <div className="supplier-offer-identity">
                    <div className="supplier-offer-icon">
                      <Building2Icon />
                    </div>

                    <div>
                      <strong>{offer.supplier}</strong>
                      <span>Record {offer.id}</span>
                    </div>
                  </div>

                  {offer.recommended && (
                    <span className="best-offer-badge">
                      <Sparkles size={12} />
                      Best offer
                    </span>
                  )}

                </div>

                <div className="supplier-offer-details">

                  <div className="offer-price">
                    <strong>{offer.price}</strong>
                    <span> / night</span>
                  </div>

                  <div className="offer-detail">
                    <span>Cancellation</span>
                    <strong>{offer.cancellation}</strong>
                  </div>

                  <div className="offer-detail">
                    <span>Payment</span>
                    <strong>{offer.payment}</strong>
                  </div>

                  <div className="offer-detail">
                    <span>Availability</span>
                    <strong className="offer-available">
                      <CheckCircle2 size={13} />
                      {offer.availability}
                    </strong>
                  </div>

                  <div className="offer-detail">
                    <span>Reliability</span>
                    <strong>{offer.reliability}</strong>
                  </div>

                </div>

              </div>
            ))}

          </div>

          {/* Comparability note */}
          <div className="offer-comparison-note">
            <ShieldCheck size={17} />

            <p>
              Offers are compared using equivalent product attributes,
              occupancy and booking conditions.
            </p>
          </div>

        </article>

        {/* AI recommendation */}
        <article className="offer-panel recommendation-panel">

          <div className="offer-panel-header">
            <div>
              <span className="panel-label">
                AI-POWERED SUPPLIER SELECTION
              </span>
              <h3>Recommended offer</h3>
            </div>

            <span className="recommendation-status">
              <BadgeCheck size={14} />
              Selected
            </span>
          </div>

          {/* Recommended supplier */}
          <div className="recommended-supplier-card">

            <div className="recommendation-icon">
              <Sparkles size={24} />
            </div>

            <span className="recommendation-label">
              BEST ELIGIBLE OFFER
            </span>

            <h3>Supplier B</h3>

            <div className="recommended-price">
              $108
              <span>/ night</span>
            </div>

            <div className="saving-indicator">
              <TrendingDown size={15} />
              Save $12 compared with the next eligible offer
            </div>

            <div className="recommended-attributes">
              <span>
                <CheckCircle2 size={13} />
                Free cancellation
              </span>

              <span>
                <CheckCircle2 size={13} />
                Pay at property
              </span>

              <span>
                <CheckCircle2 size={13} />
                Available
              </span>
            </div>

          </div>

          {/* Selection factors */}
          <div className="selection-factors">

            <div className="selection-factors-heading">
              <strong>Selection rationale</strong>
              <span>WHY THIS OFFER?</span>
            </div>

            {selectionFactors.map((factor) => {
              const Icon = factor.icon;

              return (
                <div className="selection-factor" key={factor.label}>

                  <div className="factor-icon">
                    <Icon size={18} />
                  </div>

                  <div className="factor-info">
                    <strong>{factor.label}</strong>
                    <span>{factor.description}</span>
                  </div>

                  <span className="factor-status">
                    {factor.status}
                  </span>

                </div>
              );
            })}

          </div>

          {/* Recommendation footer */}
          <div className="recommendation-footer">
            <CheckCircle2 size={17} />

            <span>
              Recommendation based on price, eligibility,
              booking conditions and supplier reliability.
            </span>
          </div>

        </article>

      </div>

      {/* Bottom strip */}
      <div className="offer-selection-bottom">

        <div className="offer-bottom-icon">
          <ShieldCheck size={22} />
        </div>

        <div>
          <strong>
            Better offers. Smarter supplier decisions.
          </strong>

          <p>
            Every recommendation remains explainable,
            comparable and traceable to its original supplier offer.
          </p>
        </div>

        <ArrowUpRight
          size={21}
          className="offer-bottom-arrow"
        />

      </div>

    </section>
  );
}

function Building2Icon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 21V9h6v12M7 7h.01M17 7h.01M7 11h.01M17 11h.01" />
    </svg>
  );
}
