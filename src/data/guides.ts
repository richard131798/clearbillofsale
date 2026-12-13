export interface StaticGuide {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  updatedAt: string;
  quickAnswer: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  references: { label: string; url: string }[];
  relatedCta: { label: string; href: string };
}

export const STATIC_GUIDES: StaticGuide[] = [
  {
    slug: 'does-a-bill-of-sale-need-to-be-notarized',
    title: 'Does a Bill of Sale Need to Be Notarized? 2026 50-State Breakdown',
    description: 'Only 6 U.S. states mandate notarization on private vehicle Bills of Sale or purchase-price forms (LA, MD, MT, NE, OH, WV)—plus 5 states that require notarizing the title itself.',
    category: 'DMV Compliance',
    readTime: '6 min read',
    updatedAt: '2026-12-01',
    quickAnswer: 'In 2026, six states (Louisiana, Maryland, Montana, Nebraska, Ohio, and West Virginia) strictly require notarization on private-party vehicle Bills of Sale or below-book transfer affidavits. Another five states (Arizona legacy paper titles, Kentucky TC 96-182, North Carolina, Oklahoma, Pennsylvania, and Wyoming) require notarizing the seller’s signature on the Certificate of Title itself.',
    sections: [
      {
        heading: 'The 6 States Where Bill of Sale Notarization Is Mandatory or Conditionally Required',
        paragraphs: [
          'Showing up at the DMV without a notary stamp in a mandatory-notary state is the #1 reason private vehicle title transfers get rejected at the counter. Never pre-sign a document at home if your state requires a notary acknowledgment—both parties must sign in the physical presence of a commissioned Notary Public.',
        ],
        bullets: [
          'Louisiana (OMV): Both the Bill of Sale and the back of the title MUST be notarized (or signed before two witnesses plus notarized acknowledgment).',
          'Maryland (MVA Form VR-181): Mandatory notarization whenever a vehicle under 7 years old is sold below NADA book value by $500+ or >20%.',
          'Montana (MVD Form MV24): Seller’s signature on the title assignment must be notarized; County Treasurers expect matching notarized closing paperwork.',
          'Nebraska (County Treasurer): Strict purchase-price verification and mandatory notarization on lien releases; strongly recommended on all private sales.',
          'Ohio (County Clerk of Courts): Seller’s title signature MUST be notarized; pre-signed titles are automatically voided by Ohio clerks.',
          'West Virginia (Form DMV-7-TR): Both buyer and seller must notarize DMV-7-TR whenever the purchase price is below 50% of NADA clean loan value.',
        ],
      },
      {
        heading: 'Title-Notary States People Often Confuse With Bill-of-Sale States',
        paragraphs: [
          'North Carolina, Oklahoma, Pennsylvania, and Wyoming do not strictly require notarizing a separate Bill of Sale, yet they DO require notarizing the seller’s signature on the back of the Certificate of Title (and Pennsylvania requires closing before a PennDOT Authorized Tag Agent). Enabling the optional Notary Block on your ClearBillOfSale PDF lets the notary stamp both documents in one 5-minute bank visit.',
        ],
      },
      {
        heading: 'When You Should Add a Notary Block Even in Non-Notary States',
        paragraphs: [
          'Even in California, Texas, or Florida where notarization is optional for standard sales, adding a Notary Acknowledgment block is smart protection in four situations: cash transactions over $10,000, family gift ($0) tax-exemption transfers (like Texas Form 14-317), classic cars sold without a modern title, or installment payment-plan sales.',
        ],
      },
    ],
    references: [
      { label: 'Louisiana Office of Motor Vehicles — Buying & Selling Requirements', url: 'https://www.expresslane.org/' },
      { label: 'Maryland MVA — Form VR-181 Bill of Sale Guidelines', url: 'https://mva.maryland.gov/' },
      { label: 'Ohio BMV — Used Vehicle Title Transfer Rules', url: 'https://www.bmv.ohio.gov/titles-used.aspx' },
    ],
    relatedCta: { label: 'Generate a Bill of Sale with Auto-Notary Block →', href: '/builder/' },
  },
  {
    slug: 'federal-odometer-disclosure-20-year-rule',
    title: 'Federal Odometer 20-Year Rule (2026): Exempt Vehicles',
    description: 'Under NHTSA 49 CFR § 580.17, Model Year 2011 and newer vehicles require mandatory odometer disclosure until 2031. Learn exact checkboxes, penalties, and exempt classes.',
    category: 'Federal Law',
    readTime: '5 min read',
    updatedAt: '2026-12-01',
    quickAnswer: 'Under NHTSA’s 20-year rolling rule (49 CFR § 580.17), every motor vehicle from Model Year 2011 or newer MUST include a signed Federal Odometer Disclosure Statement when transferred in 2026 (they do not become exempt until 2031). Model Year 2010 and older vehicles remain permanently exempt under the prior 10-year rule.',
    sections: [
      {
        heading: 'Why 2011 Is the Hard Cutoff Year Until 2031',
        paragraphs: [
          'In January 2021, NHTSA doubled the federal odometer disclosure window from 10 years to 20 years because modern vehicles routinely stay on the road past 200,000 miles. Vehicles manufactured in 2010 or earlier had already aged out under the old 10-year rule, so they stay exempt forever. Starting with Model Year 2011, every vehicle requires written mileage certification for a full 20 calendar years.',
        ],
      },
      {
        heading: 'The 3 Mandatory Federal Odometer Checkboxes',
        paragraphs: [
          'A compliant odometer statement must never just list a number—it must certify one of three exact statutory statuses under 49 CFR § 580.5:',
        ],
        bullets: [
          'Actual Mileage: The odometer reading reflects the actual mileage of the vehicle (most common).',
          'Exceeds Mechanical Limits: The mileage is in excess of the odometer’s mechanical limits (common on older 5-digit odometers that rolled past 99,999).',
          'Not Actual Mileage (NAM / Warning): The odometer reading is NOT the actual mileage—used when an instrument cluster was replaced or mileage is unknown.',
        ],
      },
      {
        heading: 'Vehicles Always Exempt Regardless of Model Year',
        paragraphs: [
          'Non-self-propelled trailers, boats/vessels (which track engine hours instead), heavy commercial trucks or Class A motorhomes with a Gross Vehicle Weight Rating (GVWR) over 16,000 pounds, and off-highway equipment are federally exempt from 49 CFR Part 580.',
        ],
      },
    ],
    references: [
      { label: 'eCFR — 49 CFR Part 580 Odometer Disclosure Requirements', url: 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-580' },
      { label: 'NHTSA — Odometer Fraud & 20-Year Disclosure Rule Overview', url: 'https://www.nhtsa.gov/vehicle-safety/odometer-fraud' },
    ],
    relatedCta: { label: 'Check Your VIN & Auto-Build Odometer Statement →', href: '/calculators/vin-check-digit-decoder/' },
  },
  {
    slug: 'how-to-sell-a-car-privately-checklist',
    title: 'How to Sell a Car Privately Without Getting Scammed (2026 Step-by-Step)',
    description: 'Complete private-party car sale checklist: bank-verified payment, 17-digit VIN match, As-Is Bill of Sale, plate removal rules, and same-day DMV Release of Liability.',
    category: 'Seller Protection',
    readTime: '7 min read',
    updatedAt: '2026-12-01',
    quickAnswer: 'To sell a car privately with zero post-sale liability: (1) verify cleared payment inside the buyer’s bank branch, (2) verify the 17-digit VIN matches the title & dashboard, (3) sign both the Certificate of Title and a Dual-Copy As-Is Bill of Sale, (4) remove your license plates (in 44 of 50 states), and (5) file your state’s online Release of Liability the same day.',
    sections: [
      {
        heading: '1. Payment Safety: Avoid Fake Cashier’s Checks & Zelle Reversals',
        paragraphs: [
          'Counterfeit cashier’s checks look identical to real ones and can take 10–14 days to bounce after your bank initially shows funds available. Never accept a mailed check, third-party escrow site, or over-payment check. Meet the buyer inside THEIR bank branch and watch the teller print the cashier’s check, or take cash and verify bills with a counterfeit pen.',
        ],
      },
      {
        heading: '2. Paperwork Closing Order (Never Skip Dual Copies)',
        paragraphs: [
          'Print two identical copies of your Bill of Sale (BUYER COPY and SELLER COPY) before meeting. Match the buyer’s government photo ID to the exact name written on the title assignment and Bill of Sale to prevent "title jumping" (curbstoning), where an unlicensed reseller leaves the buyer line blank.',
        ],
        bullets: [
          'Double-check every character of the 17-digit VIN against the windshield plate and title.',
          'Write the exact date AND time of handover—critical if the buyer runs a red light or toll booth 20 minutes after driving away.',
          'Take a clear smartphone photo of the fully signed front and back of the title before handing it over.',
        ],
      },
      {
        heading: '3. Immediately After Handing Over the Keys',
        paragraphs: [
          'In 44 states (including TX, FL, NY, PA, IL, GA, WA, NC, NJ), license plates belong to the seller—unscrew them before the buyer drives off. In California, Minnesota, Oregon, Hawaii, Alaska, and Delaware, standard plates stay with the vehicle. File your state’s Release of Liability (e.g., CA REG 138, TX VTR-346, FL HSMV 82050) BEFORE canceling your auto insurance policy.',
        ],
      },
    ],
    references: [
      { label: 'FTC — Avoiding Fake Check Scams in Private Sales', url: 'https://consumer.ftc.gov/articles/how-spot-avoid-and-report-fake-check-scams' },
      { label: 'NICB — Free VINCheck Stolen & Salvage Lookup', url: 'https://www.nicb.org/vincheck' },
    ],
    relatedCta: { label: 'Build Your Dual-Copy Private Car Bill of Sale →', href: '/builder/?type=car' },
  },
  {
    slug: 'as-is-vehicle-bill-of-sale-clause-guide',
    title: 'As-Is Vehicle Bill of Sale Clause: What It Covers (and 3 Legal Limits)',
    description: 'Exact enforceable "AS-IS, WHERE-IS" warranty disclaimer wording for private car sales, plus the 3 exceptions (title fraud, odometer fraud, mandatory smog) it cannot waive.',
    category: 'Legal Clauses',
    readTime: '5 min read',
    updatedAt: '2026-12-01',
    quickAnswer: 'Under UCC § 2-316, a conspicuous written "AS-IS, WHERE-IS" clause disclaims implied warranties of merchantability and fitness for a particular purpose—meaning the buyer cannot demand repair money if the transmission fails next week. However, "As-Is" NEVER shields a seller from fraud, odometer tampering, hidden bank liens, or mandatory state emissions laws (like California’s 90-day Smog rule).',
    sections: [
      {
        heading: 'What Makes an As-Is Disclaimer Enforceable in Small Claims Court',
        paragraphs: [
          'Judges look for conspicuous written language signed by the buyer acknowledging they had the opportunity to inspect the vehicle (or have a mechanic inspect it) prior to purchase. ClearBillOfSale prints bold UCC-aligned As-Is language plus an explicit "Disclosed Defects & Included Items" box so known wear (e.g., worn brakes, cracked windshield) is documented in black and white.',
        ],
      },
      {
        heading: '3 Things an "As-Is" Clause Cannot Override',
        paragraphs: [
          'Do not rely on "As-Is" to hide legal defects. Courts routinely unwind private sales when any of these three conditions occur:',
        ],
        bullets: [
          'Undisclosed Lien or Branded Title Fraud: Selling a salvage/flood car while verbally promising a clean title—or selling a car with an unpaid bank loan—is actionable fraud.',
          'Odometer Tampering: Federal law (49 U.S.C. § 32710) imposes treble damages ($10,000 minimum) plus attorney fees for intentional mileage misrepresentation.',
          'State-Mandated Smog / Safety Obligations: In California, the seller MUST supply a passing Smog certificate dated within 90 days; an As-Is clause cannot legally shift that duty onto the buyer.',
        ],
      },
    ],
    references: [
      { label: 'Cornell LII — UCC § 2-316 Exclusion or Modification of Warranties', url: 'https://www.law.cornell.edu/ucc/2/2-316' },
      { label: 'California DMV — Smog Inspection Requirements on Private Transfers', url: 'https://www.dmv.ca.gov/portal/vehicle-registration/smog-inspections/' },
    ],
    relatedCta: { label: 'Create an Enforceable As-Is Bill of Sale PDF →', href: '/builder/' },
  },
  {
    slug: 'buying-a-used-car-without-a-title-rules',
    title: 'Buying or Selling a Car Without a Title: 2026 Rules',
    description: 'Can you register a used car with only a Bill of Sale? Learn which states are title-exempt for older vehicles, how Bonded Titles work, and major red flags to avoid.',
    category: 'Title & Registration',
    readTime: '6 min read',
    updatedAt: '2026-12-01',
    quickAnswer: 'For modern vehicles (under 15–25 years old), a Bill of Sale ALONE will not transfer ownership at the DMV—you need a signed Certificate of Title, a Seller Duplicate Title application, or a Surety Bonded Title. Only classic/older vehicles in title-exempt states (like VT 15+ yrs, CT 20+ yrs, NH 1999 & older, ME 1994 & older, GA 1985 & older, AL 35+ yrs) can legally transfer with a Bill of Sale plus prior registration.',
    sections: [
      {
        heading: 'Title-Exempt Age Rules by State (2026)',
        paragraphs: [
          'Several states stop issuing or requiring paper titles once a vehicle reaches a statutory age threshold. In those states, a detailed, signed Bill of Sale containing the full VIN, prior registration number, and seller’s printed address serves as the primary ownership instrument:',
        ],
        bullets: [
          'Vermont: Vehicles 15+ model years old are title-exempt (for Vermont residents).',
          'Connecticut & Rhode Island: Vehicles 20+ model years old are title-exempt.',
          'New Hampshire: Model year 1999 and older vehicles transfer via Bill of Sale + VIN Verification (TDMV 19A).',
          'Maine: Model year 1994 and older are title-exempt.',
          'Georgia: Model year 1985 and older transfer with Form T-7 Bill of Sale.',
          'Alabama: Vehicles 35+ model years old are title-exempt.',
        ],
      },
      {
        heading: 'How to Safely Handle a Lost Title on a Modern Car',
        paragraphs: [
          'If a seller says "I lost the title, just take a Bill of Sale," STOP before paying cash. Ask the seller to apply for a Replacement/Duplicate Title at their DMV (usually $15–$50, often issued same-day or in 5 business days). If the vehicle was genuinely abandoned or inherited with no reachable owner, check your state’s Bonded Title process (requires a VIN inspection + surety bond worth 1.5x–2x NADA value + your signed Bill of Sale).',
        ],
      },
    ],
    references: [
      { label: 'NMVTIS — Official DOJ National Motor Vehicle Title Information System', url: 'https://vehiclehistory.bja.ojp.gov/' },
      { label: 'NICB — Free Stolen & Total Loss VIN Check', url: 'https://www.nicb.org/vincheck' },
    ],
    relatedCta: { label: 'Build a Detailed Bill of Sale With VIN Check →', href: '/builder/' },
  },
  {
    slug: 'sell-car-with-a-lien-payoff-guide',
    title: 'How to Sell a Car With a Lien Privately (Bank Payoff Guide)',
    description: 'Step-by-step 2026 guide to selling a financed car privately: 10-day lender payoff quote, bank branch closing, lien release letters, and Bill of Sale wording.',
    category: 'Finance & Liens',
    readTime: '6 min read',
    updatedAt: '2026-12-04',
    quickAnswer: 'You can legally sell a financed car with an active loan privately as long as the lender’s 10-day payoff amount is satisfied at closing. The safest method is meeting the buyer at a local branch of your lender (or using a bank-verified wire directly to the lienholder) so the bank issues an official Lien Release letter and mails the clean title directly to the buyer—backed by a signed Dual-Copy Bill of Sale stating exact payoff terms.',
    sections: [
      {
        heading: '1. Get Your Exact 10-Day Payoff Quote Before Listing',
        paragraphs: [
          'Call your auto lender or log into your loan portal to request a written 10-day payoff letter (which includes daily per-diem interest) and confirm whether your state uses paper titles or Electronic Lien and Title (ELT). Never guess your payoff balance from last month’s statement—an unpaid $40 interest gap will block the bank from releasing the lien.',
        ],
        bullets: [
          'Positive equity (sale price > loan payoff): Buyer pays the lender’s payoff directly and pays you the remaining difference in verified funds.',
          'Negative equity / underwater (loan payoff > sale price): You must bring your own cashier’s check or cash for the shortfall to the lender at closing so the balance hits $0.00 simultaneously.',
          'Electronic Lien (ELT) states (CA, FL, TX, NY, PA, VA, OH, etc.): Once paid in full, the bank electronically releases the lien with the DMV and prints/mails a paper title in 7–21 business days.',
        ],
      },
      {
        heading: '2. Safest Closing Procedures (Local Bank vs. Online Lender)',
        paragraphs: [
          'Never expect a stranger to hand you $20,000 cash on a promise that you will pay off your loan next week. Structure the closing so the buyer watches the lender get paid directly:',
        ],
        bullets: [
          'Local credit union or national bank branch: Meet the buyer inside the lender’s lobby. The buyer hands the payoff check directly to the loan officer, receives a stamped Lien Release / Payoff Receipt on bank letterhead, and pays you any remaining equity.',
          'Online-only lender (Ally, Capital One, Carvana/Bridgecrest, Chase Auto): Meet at the buyer’s bank, call your lender on speakerphone to verify payoff wiring instructions and account number, send the payoff wire directly to the lender, and document the wire confirmation number inside the Condition & Payment Notes of your Bill of Sale.',
          'Hold Deposit option: If the buyer needs 2–3 days for their credit union to cut a payoff check, sign a Hold Deposit Receipt stating the exact deposit amount, deadline, and clean-title refund guarantee.',
        ],
      },
      {
        heading: '3. What Your Bill of Sale Must Disclose on a Lien Sale',
        paragraphs: [
          'Do NOT check a blanket "free of all liens" box without disclosing the bank payoff in writing—otherwise you are signing a false warranty on closing day. Instead, explicitly state the lienholder’s name, exact payoff amount sent at closing, wire/check confirmation number, and seller’s obligation to deliver or endorse the released title immediately upon receipt.',
        ],
      },
    ],
    references: [
      { label: 'CFPB — Auto Loan Payoff & Title Release Rights', url: 'https://www.consumerfinance.gov/consumer-tools/auto-loans/' },
      { label: 'FTC — Buying & Selling a Used Car Safely', url: 'https://consumer.ftc.gov/articles/buying-used-car' },
    ],
    relatedCta: { label: 'Create a Bill of Sale + Hold Deposit Receipt PDF →', href: '/builder/' },
  },
  {
    slug: 'buying-a-car-out-of-state-privately',
    title: 'Buying a Car Out of State Privately (Tax, Temp Tags & Title)',
    description: '2026 guide to cross-border private car purchases: which state gets your sales tax, how to drive home legally with a transit permit, and VIN inspection rules.',
    category: 'Cross-Border DMV',
    readTime: '7 min read',
    updatedAt: '2026-12-04',
    quickAnswer: 'When you buy a used car privately in another state, you pay sales/use tax ONLY in your home registration state—never twice. Before driving home, verify the seller’s state notary rule (e.g., OH, LA, MT, NC, PA titles require notarization even for out-of-state buyers), secure liability insurance on the VIN, and obtain an in-transit / temporary trip permit because most sellers must remove their license plates at closing.',
    sections: [
      {
        heading: '1. Which State’s Sales Tax & Notary Rules Apply?',
        paragraphs: [
          'Two separate state rulebooks apply on an out-of-state private purchase, and confusing them causes costly return trips:',
        ],
        bullets: [
          'Sales tax follows the BUYER’S home state: Even if you buy a car in 0%-tax Oregon, Montana, or Arizona, your home DMV (e.g., California, Washington, or Colorado) will collect your home state’s full use tax when you title the car.',
          'Notarization follows the SELLER’S title state: If the seller holds an Ohio, Louisiana, North Carolina, Oklahoma, Pennsylvania, or Montana title, their signature on the title assignment MUST be notarized before you leave their state—otherwise your home DMV will reject the out-of-state title.',
          'Bill of Sale tax proof: Bring a typed Dual-Copy Bill of Sale showing both numeric and written dollar price plus disclosed defects so your home county tax clerk does not over-assess you at full retail book value.',
        ],
      },
      {
        heading: '2. Driving Home Legally Without the Seller’s Plates',
        paragraphs: [
          'In 44 of 50 states, private sellers remove their plates at the closing table. Driving an unplated vehicle across state lines invites an immediate traffic stop or impound. Prepare one of these legal options before you fly or drive out:',
        ],
        bullets: [
          'One-trip / In-Transit Permit: Most DMVs (including TX, CA, AZ, NV, WA, CO, NY) sell an online or counter 3-day to 30-day Temporary Movement Permit for $5–$35 once you have the VIN and active insurance.',
          'Same-day insurance binder: Add the vehicle’s 17-digit VIN to your auto policy before leaving the seller’s bank lobby and keep digital/printed proof of insurance alongside your signed Bill of Sale and assigned title in the glovebox.',
          'Enclosed / open auto transport: If the vehicle is non-running, classic, or 1,000+ miles away, book door-to-door carrier shipping and have the driver inspect and note condition on the Bill of Lading.',
        ],
      },
      {
        heading: '3. Out-of-State VIN Verification & Emissions Checks at Home',
        paragraphs: [
          'Nearly every state requires a physical VIN verification (e.g., California REG 31, Florida HSMV 82042, Colorado DR 2698, Texas emissions/inspection counties, Montana MV20) before converting an out-of-state title into a local title. Double-checking the 17-digit ISO-3779 VIN check digit before paying prevents buying a vehicle whose dashboard plate and title mismatch by a single character.',
        ],
      },
    ],
    references: [
      { label: 'NHTSA — 49 CFR § 580 Federal Odometer Disclosure Rules', url: 'https://www.nhtsa.gov/odometer-fraud' },
      { label: 'NMVTIS — Multi-State Vehicle Title & Brand Verification', url: 'https://vehiclehistory.bja.ojp.gov/' },
    ],
    relatedCta: { label: 'Estimate Home-State Vehicle Sales Tax →', href: '/calculators/vehicle-sales-tax-calculator/' },
  },
];

export const GUIDE_BY_SLUG: Record<string, StaticGuide> = Object.fromEntries(STATIC_GUIDES.map((g) => [g.slug, g]));
