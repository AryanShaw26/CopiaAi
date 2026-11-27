import {
  Building2,
  MapPin,
  Star,
  CheckCircle2,
  Database,
  Link2,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  BedDouble,
  Wifi,
  Waves,
  Utensils,
} from 'lucide-react';

const suppliers = [
  {
    name: 'Supplier A',
    hotel: 'Grand View Hotel',
    price: '$120',
    id: 'Record 1042',
  },
  {
    name: 'Supplier B',
    hotel: 'Grandview Hotel',
    price: '$108',
    id: 'Record 2871',
  },
  {
    name: 'Supplier C',
    hotel: 'Grand View Resort',
    price: '$135',
    id: 'Record 3918',
  },
];

const attributes = [
  { label: 'Property name', value: 'Normalized' },
  { label: 'Location', value: 'Verified' },
  { label: 'Hotel category', value: 'Standardized' },
  { label: 'Amenities', value: 'Validated' },
];

export default function HotelInventoryIntelligence() {
  return (
    <section className="hotel-intelligence">

      {/* SECTION HEADING */}

      <div className="hotel-intelligence-heading">

        <div className="section-eyebrow">
          <Building2 size={14} />
          HOTEL INVENTORY INTELLIGENCE
        </div>

        <div className="hotel-intelligence-heading-content">

          <h2>
            Every hotel.
            <br />
            <span>One trusted inventory.</span>
          </h2>

          <p>
            Copia AI connects fragmented hotel records across multiple
            suppliers, identifies equivalent properties and creates
            enriched, trustworthy hotel profiles through intelligent
            entity resolution.
          </p>

        </div>
      </div>


      {/* MAIN CONTENT */}

      <div className="hotel-intelligence-grid">

        {/* LEFT: UNIFIED HOTEL PROFILE */}

        <article className="hotel-profile-panel">

          <div className="hotel-panel-heading">
            <div>
              <span className="hotel-panel-eyebrow">
                UNIFIED PROPERTY PROFILE
              </span>

              <h3>Canonical hotel record</h3>
            </div>

            <span className="hotel-verified-badge">
              <CheckCircle2 size={14} />
              Verified
            </span>
          </div>


          {/* HOTEL VISUAL */}

          <div className="hotel-property-visual">

            <div className="hotel-property-image">

              <div className="hotel-image-overlay">
                <span>PROPERTY PREVIEW</span>
              </div>

              <div className="hotel-architecture">
                <div className="architecture-building">
                  <div className="architecture-windows">
                    {Array.from({ length: 12 }).map((_, index) => (
                      <i key={index} />
                    ))}
                  </div>
                </div>

                <div className="architecture-palm palm-left" />
                <div className="architecture-palm palm-right" />
              </div>

              <div className="hotel-image-location">
                <MapPin size={13} />
                Dubai, United Arab Emirates
              </div>

            </div>


            <div className="hotel-property-information">

              <div className="hotel-property-title">
                <div>
                  <h3>Grand View Hotel</h3>

                  <div className="hotel-property-location">
                    <MapPin size={13} />
                    Dubai, UAE
                  </div>
                </div>

                <div className="hotel-rating">
                  <Star size={14} fill="currentColor" />
                  4.8
                </div>
              </div>

              <div className="hotel-property-description">
                Unified property profile created from multiple
                supplier records.
              </div>

              <div className="hotel-property-tags">
                <span><BedDouble size={13} /> Premium Stay</span>
                <span><Wifi size={13} /> Free Wi-Fi</span>
                <span><Waves size={13} /> Swimming Pool</span>
                <span><Utensils size={13} /> Restaurant</span>
              </div>

            </div>
          </div>


          {/* PROPERTY ATTRIBUTES */}

          <div className="hotel-attributes">

            <div className="hotel-subsection-title">
              <span>Normalized attributes</span>
              <ShieldCheck size={16} />
            </div>

            {attributes.map((attribute) => (
              <div className="hotel-attribute-row" key={attribute.label}>
                <span>{attribute.label}</span>

                <strong>
                  {attribute.value}
                  <CheckCircle2 size={14} />
                </strong>
              </div>
            ))}

          </div>

        </article>


        {/* RIGHT: SUPPLIER RECORDS */}

        <article className="hotel-suppliers-panel">

          <div className="hotel-panel-heading">
            <div>
              <span className="hotel-panel-eyebrow">
                INTELLIGENT ENTITY RESOLUTION
              </span>

              <h3>Connected supplier records</h3>
            </div>

            <span className="supplier-count">03 SOURCES</span>
          </div>


          {/* MATCHING VISUAL */}

          <div className="supplier-matching-visual">

            <div className="supplier-matching-header">
              <Database size={17} />
              <span>Incoming property records</span>
            </div>

            <div className="supplier-records">

              {suppliers.map((supplier) => (
                <div className="supplier-record" key={supplier.id}>

                  <div className="supplier-record-icon">
                    <Building2 size={19} />
                  </div>

                  <div className="supplier-record-details">
                    <strong>{supplier.hotel}</strong>
                    <span>
                      {supplier.name} · {supplier.id}
                    </span>
                  </div>

                  <div className="supplier-record-price">
                    {supplier.price}
                  </div>

                </div>
              ))}

            </div>


            <div className="supplier-match-indicator">
              <span />
              <Link2 size={15} />
              <span />
              <strong>Potential entity match</strong>
            </div>


            <div className="supplier-golden-record">

              <div className="golden-record-icon">
                <Database size={23} />
              </div>

              <div>
                <strong>One Golden Record</strong>
                <span>3 linked supplier records</span>
              </div>

              <CheckCircle2 size={19} />

            </div>

          </div>


          {/* INTELLIGENCE SUMMARY */}

          <div className="hotel-intelligence-summary">

            <div className="hotel-summary-icon">
              <Sparkles size={17} />
            </div>

            <div>
              <strong>AI-powered property intelligence</strong>
              <p>
                Duplicate records identified and consolidated
                into one consistent property profile.
              </p>
            </div>

          </div>

        </article>

      </div>


      {/* BOTTOM INFORMATION BAR */}

      <div className="hotel-intelligence-footer">

        <div className="hotel-footer-icon">
          <ShieldCheck size={20} />
        </div>

        <div>
          <strong>
            One property. Multiple suppliers. One trusted identity.
          </strong>

          <p>
            Every canonical hotel record maintains linked source
            information and traceable data provenance.
          </p>
        </div>

        <ArrowUpRight className="hotel-footer-arrow" size={20} />

      </div>

    </section>
  );
}