export interface SaleTypePreset {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  headline: string;
  seoTitle: string;
  seoDesc: string;
  category: 'vehicle' | 'marine' | 'equipment' | 'property' | 'finance';
  idLabel: string;
  idPlaceholder: string;
  hasOdometer: boolean;
  odometerLabel: string;
  showVinValidator: boolean;
  sample: {
    year: string;
    make: string;
    model: string;
    bodyColor: string;
    identifier: string;
    odometer: string;
    price: string;
    paymentMethod: string;
    conditionNotes: string;
  };
  legalHighlights: string[];
  faqs: { q: string; a: string }[];
}

export const SALE_TYPES: SaleTypePreset[] = [
  {
    id: 'car',
    slug: 'car-bill-of-sale',
    name: 'Car / Truck / SUV Bill of Sale',
    shortName: 'Used Car / SUV',
    headline: 'Private-Party Car, Truck & SUV Bill of Sale PDF',
    seoTitle: 'Free Car Bill of Sale PDF Generator (50-State DMV & Odometer)',
    seoDesc: 'Generate a 2026 state-compliant private-party car, truck, or SUV bill of sale PDF with ISO-3779 VIN check, Federal Odometer Disclosure, As-Is clause, and Notary block.',
    category: 'vehicle',
    idLabel: '17-Digit VIN',
    idPlaceholder: 'e.g. 5YJ3E1EA7NF123456',
    hasOdometer: true,
    odometerLabel: 'Odometer Reading (Miles)',
    showVinValidator: true,
    sample: {
      year: '2019',
      make: 'Toyota',
      model: 'RAV4 XLE AWD',
      bodyColor: 'Magnetic Gray Metallic',
      identifier: '2T3P1RFV1KW014829',
      odometer: '64250',
      price: '21500',
      paymentMethod: 'Cashier’s Check (Verified at Bank)',
      conditionNotes: 'Sold strictly AS-IS with two smart keys, owner’s manual, and clean title in hand. Minor curb scuff on front-right alloy wheel disclosed to buyer.',
    },
    legalHighlights: [
      'Includes Federal 49 CFR § 580 Odometer Disclosure block (mandatory for 2011+ model years).',
      'Explicit "AS-IS, WHERE-IS" warranty disclaimer + Seller No-Lien & Title Authority warranty.',
      'Dual-Copy option prints matching BUYER COPY & SELLER COPY sheets for immediate signing.',
    ],
    faqs: [
      {
        q: 'Does a private car bill of sale replace the Certificate of Title?',
        a: 'No. In almost every U.S. state, you must sign over the physical Certificate of Title AND sign a Bill of Sale. The Bill of Sale proves the exact purchase price for DMV sales tax, locks in the As-Is condition, and records the timestamp of delivery.',
      },
      {
        q: 'Do I need an odometer disclosure for a 2008 car?',
        a: 'No. Under the NHTSA 20-year rule (49 CFR § 580.17), vehicles from Model Year 2010 and older are exempt from federal odometer disclosure. Vehicles from Model Year 2011 and newer require disclosure until 2031.',
      },
    ],
  },
  {
    id: 'motorcycle',
    slug: 'motorcycle-bill-of-sale',
    name: 'Motorcycle & Scooter Bill of Sale',
    shortName: 'Motorcycle',
    headline: 'Motorcycle, Dirt Bike & Scooter Bill of Sale PDF',
    seoTitle: 'Motorcycle Bill of Sale PDF — VIN, Mileage & As-Is Release',
    seoDesc: 'Create a 50-state motorcycle or scooter bill of sale PDF with 17-digit VIN verification, mileage disclosure, aftermarket parts list, and optional notary block.',
    category: 'vehicle',
    idLabel: '17-Digit Motorcycle VIN',
    idPlaceholder: 'e.g. 1HD1KBM18GB642910',
    hasOdometer: true,
    odometerLabel: 'Odometer Reading (Miles)',
    showVinValidator: true,
    sample: {
      year: '2021',
      make: 'Yamaha',
      model: 'MT-07 (689cc)',
      bodyColor: 'Storm Fluo',
      identifier: 'JYARM33EXMA002418',
      odometer: '7840',
      price: '6900',
      paymentMethod: 'Cash in Person',
      conditionNotes: 'Includes two keys, rear paddock stand, and factory exhaust. Sold AS-IS with no mechanical warranty.',
    },
    legalHighlights: [
      'Validates standard 17-digit post-1981 motorcycle VINs offline in your browser.',
      'Documents engine displacement (cc), aftermarket accessories, and clean title transfer.',
      'Protects seller from post-sale test-ride or mechanical disputes via As-Is language.',
    ],
    faqs: [
      {
        q: 'Do dirt bikes without titles need a Bill of Sale?',
        a: 'Yes. Off-highway motorcycles and dirt bikes often lack street titles; a signed Bill of Sale with the 17-digit VIN / frame number is essential for OHV registration and proof of ownership.',
      },
    ],
  },
  {
    id: 'boat',
    slug: 'boat-bill-of-sale',
    name: 'Boat, Vessel & Motor Bill of Sale',
    shortName: 'Boat & Motor',
    headline: 'Boat, Outboard Motor & Hull (HIN) Bill of Sale PDF',
    seoTitle: 'Boat Bill of Sale PDF — Hull ID (HIN), Outboard Motor & Trailer',
    seoDesc: 'Generate a Coast Guard & state wildlife agency ready Boat Bill of Sale PDF with 12-character HIN, engine hours, outboard serial number, and bundled trailer details.',
    category: 'marine',
    idLabel: '12-Char Hull ID Number (HIN)',
    idPlaceholder: 'e.g. US-BWM12345G819',
    hasOdometer: true,
    odometerLabel: 'Engine Hours',
    showVinValidator: false,
    sample: {
      year: '2018',
      make: 'Boston Whaler',
      model: '170 Montauk (17 ft Fiberglass) + Mercury 90HP FourStroke',
      bodyColor: 'Classic White / Navy Trim',
      identifier: 'BWCE4821D818',
      odometer: '245 hrs',
      price: '32500',
      paymentMethod: 'Bank Wire Transfer',
      conditionNotes: 'Includes 90HP Mercury outboard (S/N 2B518290), Garmin GPSMAP 742xs, Bimini top, and galvanized single-axle trailer. Sold AS-IS.',
    },
    legalHighlights: [
      'Dedicated 12-character Hull Identification Number (HIN) and Engine Hours fields.',
      'Itemize outboard motor serial numbers and boat trailer separately for tax clarity (many states tax boats and trailers differently).',
      'Optional Notary Block ready for USCG documentation or state marine boards.',
    ],
    faqs: [
      {
        q: 'Should I itemize the boat, motor, and trailer prices separately?',
        a: 'Yes! States like Texas, Florida, and Georgia tax boats, outboard motors, and boat trailers under different agencies or rate structures. Listing the bundled equipment clearly in the Condition & Included Gear section saves headaches at the tax office.',
      },
    ],
  },
  {
    id: 'trailer',
    slug: 'trailer-bill-of-sale',
    name: 'Utility, Cargo & Boat Trailer Bill of Sale',
    shortName: 'Trailer',
    headline: 'Utility, Enclosed Cargo & Boat Trailer Bill of Sale PDF',
    seoTitle: 'Trailer Bill of Sale PDF — VIN, GVWR, Axles & DMV Transfer',
    seoDesc: 'Create a 50-state utility, flatbed, enclosed cargo, or boat trailer bill of sale PDF with VIN/serial number, GVWR weight class, and instant printable dual copy.',
    category: 'vehicle',
    idLabel: 'Trailer VIN / Serial Number',
    idPlaceholder: 'e.g. 5NHUUS219NT045120',
    hasOdometer: false,
    odometerLabel: 'Odometer (N/A)',
    showVinValidator: true,
    sample: {
      year: '2022',
      make: 'Big Tex',
      model: '70PI 7x16 Tandem Axle Utility Trailer (7,000 lb GVWR)',
      bodyColor: 'Black Powder Coat',
      identifier: '16VNX1629N2048192',
      odometer: '',
      price: '3850',
      paymentMethod: 'Cash / Zelle Verified',
      conditionNotes: 'Includes spare tire mounted on tongue, 4-ft rear ramp gate, and working LED brake lights. Sold AS-IS.',
    },
    legalHighlights: [
      'Captures trailer VIN, axle configuration, and GVWR (critical for states that exempt light trailers under 3,000 lbs from titling).',
      'Cleanly omits irrelevant odometer disclosure sections.',
      'Accepted by county tag offices for title-exempt utility trailer registrations.',
    ],
    faqs: [
      {
        q: 'My utility trailer has no title—is a Bill of Sale enough?',
        a: 'In many states (e.g., Georgia, Alabama, Texas under 4,000 lbs GVWR), light utility trailers are non-titled and transfer strictly via a signed Bill of Sale plus the seller’s prior registration receipt.',
      },
    ],
  },
  {
    id: 'rv',
    slug: 'rv-camper-bill-of-sale',
    name: 'RV, Motorhome & Travel Trailer Bill of Sale',
    shortName: 'RV / Camper',
    headline: 'RV, Motorhome & Fifth-Wheel Camper Bill of Sale PDF',
    seoTitle: 'RV & Travel Trailer Bill of Sale PDF — VIN, Generator & As-Is',
    seoDesc: 'Generate a state-compliant RV, Class A/B/C motorhome, or travel trailer bill of sale PDF with VIN validation, mileage/generator hours, and lien-free warranty.',
    category: 'vehicle',
    idLabel: '17-Digit RV / Chassis VIN',
    idPlaceholder: 'e.g. 1F66F5DN5M0A12345',
    hasOdometer: true,
    odometerLabel: 'Odometer Reading (Miles)',
    showVinValidator: true,
    sample: {
      year: '2020',
      make: 'Winnebago',
      model: 'Minnie Winnie 25B (Class C)',
      bodyColor: 'White / Graphite Graphics',
      identifier: '1FDXE4FS3KDC29411',
      odometer: '28400',
      price: '68000',
      paymentMethod: 'Cashier’s Check + Bank Payoff Release',
      conditionNotes: 'Includes Onan 4000W generator (112 hrs), weight-distribution hitch, 30A shore power cord, and sewer kit. Sold AS-IS.',
    },
    legalHighlights: [
      'Covers motorized Class A/B/C RVs (with Federal Odometer Disclosure) and towable travel trailers.',
      'Captures generator hours, solar upgrades, and included camping gear.',
      'Includes strict Seller Lien-Free Warranty for high-value private RV closings.',
    ],
    faqs: [
      {
        q: 'Do motorized RVs require Federal Odometer Disclosure?',
        a: 'Yes, if the RV is Model Year 2011 or newer and has a GVWR of 16,000 lbs or less. Larger Class A motorhomes over 16,000 lbs GVWR are federally exempt from odometer disclosure, though recording mileage on the Bill of Sale is still best practice.',
      },
    ],
  },
  {
    id: 'atv',
    slug: 'atv-utv-bill-of-sale',
    name: 'ATV, UTV & Side-by-Side Bill of Sale',
    shortName: 'ATV / UTV',
    headline: 'ATV, UTV, Side-by-Side & Snowmobile Bill of Sale PDF',
    seoTitle: 'ATV & UTV Bill of Sale PDF — VIN, Engine Hours & OHV Transfer',
    seoDesc: 'Build a printable ATV, UTV, Polaris/Can-Am side-by-side, or snowmobile bill of sale PDF with 17-digit VIN, engine hours, and As-Is release.',
    category: 'vehicle',
    idLabel: '17-Digit ATV / UTV VIN',
    idPlaceholder: 'e.g. 3NSRRE992MM123456',
    hasOdometer: true,
    odometerLabel: 'Miles / Engine Hours',
    showVinValidator: true,
    sample: {
      year: '2022',
      make: 'Polaris',
      model: 'Ranger XP 1000 NorthStar',
      bodyColor: 'Matte Titanium',
      identifier: '4XARRE992N8412903',
      odometer: '1,120 mi / 148 hrs',
      price: '18900',
      paymentMethod: 'Cashier’s Check',
      conditionNotes: 'Includes 4,500 lb winch, polycarbonate windshield, and plow mount. Sold AS-IS for off-highway use.',
    },
    legalHighlights: [
      'Records both odometer miles and engine hours for OHV / powersports equipment.',
      'Ideal for states where ATVs and snowmobiles transfer via Bill of Sale + MCO without street titles.',
    ],
    faqs: [
      {
        q: 'Why is a Bill of Sale critical when buying a used ATV?',
        a: 'Many states do not issue titles for off-road ATVs or UTVs. Without a signed Bill of Sale bearing the 17-digit VIN and seller’s printed name/address, you cannot prove ownership for trail permits or theft insurance.',
      },
    ],
  },
  {
    id: 'golf-cart',
    slug: 'golf-cart-bill-of-sale',
    name: 'Golf Cart & LSV Bill of Sale',
    shortName: 'Golf Cart',
    headline: 'Golf Cart & Low-Speed Vehicle (LSV) Bill of Sale PDF',
    seoTitle: 'Golf Cart Bill of Sale PDF — Serial Number, Batteries & As-Is',
    seoDesc: 'Generate a printable Club Car, EZ-GO, or Yamaha golf cart bill of sale PDF with chassis serial number, battery age/charger details, and As-Is warranty disclaimer.',
    category: 'equipment',
    idLabel: 'Chassis Serial / VIN',
    idPlaceholder: 'e.g. JE2134-184920',
    hasOdometer: false,
    odometerLabel: 'Hours / Miles',
    showVinValidator: false,
    sample: {
      year: '2021',
      make: 'Club Car',
      model: 'Onward 4-Passenger Lifted (48V Lithium)',
      bodyColor: 'Metallic Tuxedo Black',
      identifier: 'JE2134-184920',
      odometer: '',
      price: '9400',
      paymentMethod: 'Cash / Bank Transfer',
      conditionNotes: 'Includes OEM 48V smart charger, 2 ignition keys, LED light kit, and rear flip seat. Battery pack installed 2023. Sold AS-IS.',
    },
    legalHighlights: [
      'Captures manufacturer serial number, 48V/gas specs, battery age, and charger inclusion.',
      'Required by HOAs, gated communities, and municipalities issuing street-legal LSV permits.',
    ],
    faqs: [
      {
        q: 'Do golf carts have a 17-digit VIN?',
        a: 'Only street-legal Low-Speed Vehicles (LSVs) carry a 17-digit VIN. Standard Club Car, EZ-GO, and Yamaha carts use a shorter manufacturer serial number located under the glove box or seat frame.',
      },
    ],
  },
  {
    id: 'heavy-equipment',
    slug: 'heavy-equipment-bill-of-sale',
    name: 'Tractor & Heavy Equipment Bill of Sale',
    shortName: 'Tractor / Equip',
    headline: 'Tractor, Skid Steer & Farm Equipment Bill of Sale PDF',
    seoTitle: 'Heavy Equipment & Tractor Bill of Sale PDF — Serial, Hours & UCC',
    seoDesc: 'Create a commercial-grade tractor, excavator, mower, or skid steer bill of sale PDF with PIN/serial number, engine hours, attachments list, and UCC lien-free warranty.',
    category: 'equipment',
    idLabel: 'PIN / Machine Serial Number',
    idPlaceholder: 'e.g. 1LV1025RCMM412890',
    hasOdometer: true,
    odometerLabel: 'Engine Hours (Meter)',
    showVinValidator: false,
    sample: {
      year: '2021',
      make: 'John Deere',
      model: '1025R Sub-Compact Utility Tractor + 120R Loader',
      bodyColor: 'John Deere Green',
      identifier: '1LV1025RCMM412890',
      odometer: '318 hrs',
      price: '17800',
      paymentMethod: 'Bank Wire Transfer',
      conditionNotes: 'Includes 120R quick-attach front loader, 60D AutoConnect mower deck, and ROPS. Seller warrants equipment is free of all UCC-1 financing liens. Sold AS-IS.',
    },
    legalHighlights: [
      'Explicit UCC-1 / Equipment Financing Lien-Free Warranty from Seller.',
      'Dedicated Product Identification Number (PIN), Engine Hours, and included implements list.',
    ],
    faqs: [
      {
        q: 'Why does heavy equipment need a lien-free warranty?',
        a: 'Tractors and skid steers rarely have DMV titles—lenders secure them via Secretary of State UCC-1 filings. Always run a UCC search and bind the seller to an explicit lien-free warranty on the Bill of Sale.',
      },
    ],
  },
  {
    id: 'livestock',
    slug: 'horse-livestock-bill-of-sale',
    name: 'Horse & Livestock Bill of Sale',
    shortName: 'Horse / Livestock',
    headline: 'Horse, Cattle & Equine Bill of Sale PDF',
    seoTitle: 'Horse & Livestock Bill of Sale PDF — Markings, Coggins & As-Is',
    seoDesc: 'Generate a printable Horse or Livestock Bill of Sale PDF with AQHA/registry number, markings, microchip/brand, Coggins & vet-check notes, and As-Is clause.',
    category: 'property',
    idLabel: 'Registry / Microchip / Brand ID',
    idPlaceholder: 'e.g. AQHA #5918420 / Bay Gelding',
    hasOdometer: false,
    odometerLabel: 'Age / Height',
    showVinValidator: false,
    sample: {
      year: '2018',
      make: 'American Quarter Horse',
      model: 'Bay Gelding ("Copper Creek") — 15.1 Hands',
      bodyColor: 'Bay w/ White Star & Left Hind Sock',
      identifier: 'AQHA #5918420',
      odometer: '',
      price: '8500',
      paymentMethod: 'Cashier’s Check',
      conditionNotes: 'Negative Coggins test dated within 30 days provided at pickup. Buyer completed/waived Pre-Purchase Exam (PPE). Sold AS-IS with signed registry transfer.',
    },
    legalHighlights: [
      'Documents breed, sex, markings, brand/microchip, and registry transfer paperwork.',
      'Captures Pre-Purchase Vet Exam (PPE) acknowledgment and Coggins health certificate delivery.',
    ],
    faqs: [
      {
        q: 'Is a Bill of Sale required when selling a horse?',
        a: 'Yes. In brand-inspection states (e.g., TX, MT, WY, CO, AZ) and for interstate transport, a signed Bill of Sale listing markings, brand/registry number, and transfer date is legally required.',
      },
    ],
  },
  {
    id: 'general-property',
    slug: 'general-personal-property-bill-of-sale',
    name: 'General Personal Property Bill of Sale',
    shortName: 'General Property',
    headline: 'General Personal Property & Equipment Bill of Sale PDF',
    seoTitle: 'General Bill of Sale PDF — Personal Property, Tools & Electronics',
    seoDesc: 'Create a universal As-Is Bill of Sale PDF for furniture, electronics, business assets, musical instruments, cameras, or tools—100% private in your browser.',
    category: 'property',
    idLabel: 'Serial / Model Number (Optional)',
    idPlaceholder: 'e.g. SN-C02Z9182LVDQ',
    hasOdometer: false,
    odometerLabel: 'Quantity / Spec',
    showVinValidator: false,
    sample: {
      year: '2024',
      make: 'Commercial Espresso Setup',
      model: 'La Marzocco Linea Mini + Mazzer Mini Grinder',
      bodyColor: 'Stainless Steel',
      identifier: 'LM-2024-88412',
      odometer: '',
      price: '4600',
      paymentMethod: 'Cash / Verified Zelle',
      conditionNotes: 'Includes bottomless portafilter, knock box, and water filter kit. Tested in buyer’s presence at pickup. Sold strictly AS-IS.',
    },
    legalHighlights: [
      'Cleanly omits vehicle/odometer jargon for non-DMV personal or business asset sales.',
      'Establishes instant proof of purchase for accounting, insurance, and warranty disputes.',
    ],
    faqs: [
      {
        q: 'When should I use a General Bill of Sale?',
        a: 'Use it for any private sale over $300—such as business equipment, cameras, watches, appliances, tools, or furniture—so both parties have an indisputable As-Is receipt.',
      },
    ],
  },
  {
    id: 'promissory-note',
    slug: 'installment-payment-bill-of-sale',
    name: 'Installment / Payment-Plan Vehicle Bill of Sale',
    shortName: 'Payment Plan',
    headline: 'Installment Payment Vehicle Bill of Sale & Balance Schedule PDF',
    seoTitle: 'Vehicle Bill of Sale with Payment Plan PDF — Deposit & Balance Terms',
    seoDesc: 'Generate a private-party vehicle bill of sale PDF that clearly documents a down payment, remaining balance schedule, title-hold terms, and buyer default remedies.',
    category: 'finance',
    idLabel: '17-Digit VIN',
    idPlaceholder: 'e.g. 1HGCV1F34LA012345',
    hasOdometer: true,
    odometerLabel: 'Odometer Reading (Miles)',
    showVinValidator: true,
    sample: {
      year: '2020',
      make: 'Honda',
      model: 'Accord Sport 1.5T',
      bodyColor: 'Platinum White Pearl',
      identifier: '1HGCV1F33LA048291',
      odometer: '52100',
      price: '19200',
      paymentMethod: 'Down Payment $6,000 today + 12 monthly payments of $1,100 due on the 1st',
      conditionNotes: 'Seller retains lien / title release until full balance of $19,200 is paid in cleared funds. Buyer must maintain full comprehensive & collision insurance naming Seller as loss payee.',
    },
    legalHighlights: [
      'Documents exact down payment received today plus remaining installment schedule.',
      'Includes clear payment-terms block alongside standard As-Is and odometer disclosures.',
    ],
    faqs: [
      {
        q: 'Should I hand over a clean signed title before receiving the final payment?',
        a: 'No. In a private-party installment sale, either record yourself as the official Lienholder on the title at the DMV or retain title transfer until the final cleared payment is received, and require full-coverage insurance.',
      },
    ],
  },
  {
    id: 'gift-transfer',
    slug: 'gift-vehicle-bill-of-sale',
    name: 'Family Gift ($0) Vehicle Bill of Sale',
    shortName: 'Family Gift ($0)',
    headline: 'Family Gift ($0 Consideration) Vehicle Bill of Sale PDF',
    seoTitle: 'Gift Vehicle Bill of Sale PDF ($0 Transfer) — Family DMV Exemption',
    seoDesc: 'Generate a $0 Family Gift Vehicle Bill of Sale PDF with love-and-affection consideration language, Federal Odometer Disclosure, and optional Notary block for DMV gift tax exemptions.',
    category: 'finance',
    idLabel: '17-Digit VIN',
    idPlaceholder: 'e.g. 1C4RJFBG8LC123456',
    hasOdometer: true,
    odometerLabel: 'Odometer Reading (Miles)',
    showVinValidator: true,
    sample: {
      year: '2017',
      make: 'Subaru',
      model: 'Outback 2.5i Premium',
      bodyColor: 'Wilderness Green',
      identifier: '4S4BSACC7H3319402',
      odometer: '88400',
      price: '0',
      paymentMethod: 'Family Gift ($0.00 — Love & Affection between Immediate Family)',
      conditionNotes: 'Bona fide gift transfer from Parent to Child with zero monetary consideration or debt assumption. Sold/transferred strictly AS-IS.',
    },
    legalHighlights: [
      'Formats "$0.00 (Bona Fide Family Gift)" cleanly without triggering missing-price errors.',
      'Includes optional Notary block (required by states like Texas Form 14-317 for family gift tax exemptions).',
    ],
    faqs: [
      {
        q: 'Does gifting a car to family eliminate DMV sales tax?',
        a: 'Most states exempt immediate family transfers (parent, child, spouse, sibling) from percentage sales tax—replacing it with a nominal $10–$15 gift fee—provided both parties document the relationship and sign a Gift Affidavit or Bill of Sale.',
      },
    ],
  },
];

export const SALE_TYPE_BY_ID: Record<string, SaleTypePreset> = Object.fromEntries(SALE_TYPES.map((t) => [t.id, t]));
export const SALE_TYPE_BY_SLUG: Record<string, SaleTypePreset> = Object.fromEntries(SALE_TYPES.map((t) => [t.slug, t]));
