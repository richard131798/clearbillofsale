export interface ComparePage {
  slug: string;
  competitor: string;
  competitorPrice: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  painPoints: string[];
  rows: { feature: string; us: string; them: string }[];
  verdict: string;
}

export const COMPARES: ComparePage[] = [
  {
    slug: 'lawdepot-alternative',
    competitor: 'LawDepot',
    competitorPrice: '$39/month after 7-day trial',
    title: 'ClearBillOfSale vs LawDepot (2026): No $39/mo Subscription Trap',
    description: 'Compare ClearBillOfSale ($14.90 one-time) vs LawDepot ($39/mo recurring) for 50-state vehicle, boat, and property Bill of Sale PDFs with zero account required.',
    h1: 'ClearBillOfSale vs. LawDepot: Skip the $39/mo Legal Subscription',
    intro: 'LawDepot forces you through a 12-step questionnaire before locking your PDF behind a credit-card trial that converts into a $39/month ($468/year) recurring charge. ClearBillOfSale lets you draft, validate your 17-digit VIN, preview every clause live, and export a clean 50-state Dual-Copy PDF for a flat $14.90 one-time fee—with zero account and zero recurring billing.',
    painPoints: [
      'LawDepot requires creating an account and entering a card for a "free trial" that auto-renews at $39/mo if you forget to cancel.',
      'Your personal address, driver license, and VIN are stored on LawDepot cloud servers rather than staying local in your browser.',
      'No built-in ISO-3779 VIN check-digit validation or instant Federal 20-year odometer compliance warning.',
    ],
    rows: [
      { feature: 'Pricing Model', us: '$14.90 one-time (0 recurring fees)', them: '7-day trial → $39/month auto-renew' },
      { feature: 'Account / Login Required', us: 'None — start typing in 1 second', them: 'Mandatory email + card before PDF' },
      { feature: 'Data Privacy', us: '100% browser-local PDF (never uploaded)', them: 'Stored on third-party cloud servers' },
      { feature: '50-State DMV & 6-State Notary Auto-Toggle', us: 'Included (auto-enables for LA/MD/MT/NE/OH/WV)', them: 'Basic state dropdown' },
      { feature: 'Built-in 17-Digit VIN Check-Digit Validator', us: 'Real-time offline ISO-3779 verification', them: 'Not included' },
      { feature: 'Dual-Copy Print Pack (Buyer + Seller Copy)', us: '1-click combined 300-DPI PDF', them: 'Single copy only' },
      { feature: 'English & Spanish (Español) PDF Output', us: 'Instant EN / ES toggle included', them: 'English only' },
    ],
    verdict: 'If you are selling a car, boat, trailer, or piece of equipment today and never want to fight a recurring subscription cancellation, ClearBillOfSale saves you $450+ per year while giving you stronger DMV guardrails.',
  },
  {
    slug: 'eforms-alternative',
    competitor: 'eForms',
    competitorPrice: '$45/month after 7-day trial',
    title: 'ClearBillOfSale vs eForms (2026): Faster, Private & One-Time $14.90',
    description: 'Compare ClearBillOfSale vs eForms for private-party vehicle and property bills of sale. No $45/month trial lock-in, instant browser PDF, built-in VIN & odometer checks.',
    h1: 'ClearBillOfSale vs. eForms: Real DMV Guardrails Without $45/mo Billing',
    intro: 'eForms offers blank static templates alongside an online builder that pushes users into a $45/month subscription after a 7-day trial. ClearBillOfSale gives you a purpose-built 50-state Bill of Sale engine with offline VIN check-digit validation, automatic 2011+ Federal Odometer alerts, and clean Dual-Copy PDFs for $14.90 once.',
    painPoints: [
      'Static blank PDFs from eForms make you hand-write tiny lines, risk illegible VIN typos, and omit state-specific notary or smog/plate rules.',
      'eForms’ interactive wizard locks final PDF downloads behind a recurring $45/month membership.',
      'No built-in Clean Sample Demo PDF to verify print sharpness before paying.',
    ],
    rows: [
      { feature: 'Pricing Model', us: '$14.90 one-time — lifetime access to your pack', them: '$45/month recurring after 7-day trial' },
      { feature: 'Free Watermarked Draft + Clean Sample PDF', us: 'Instant download with zero email gate', them: 'Email/card gate on interactive export' },
      { feature: 'Federal 20-Year Odometer Alert (2011+)', us: 'Auto-calculated from your VIN / Model Year', them: 'Manual checkbox only' },
      { feature: 'State DMV Form Reference & Plate Rule', us: 'All 50 states + D.C. built into header & checklist', them: 'Separate blog reading required' },
      { feature: '12 Transaction Presets (Car, Boat, RV, Gift)', us: '1-click tailored fields & clauses', them: 'Generic template swap' },
      { feature: 'Browser Privacy', us: 'Zero server storage of Buyer/Seller PII', them: 'Account-linked cloud storage' },
    ],
    verdict: 'For private sellers and buyers who want a crisp, typed, error-checked Bill of Sale on closing day without signing up for another monthly software plan, ClearBillOfSale is faster, safer, and 95% cheaper.',
  },
  {
    slug: 'rocket-lawyer-alternative',
    competitor: 'Rocket Lawyer',
    competitorPrice: '$39.99/month membership',
    title: 'ClearBillOfSale vs Rocket Lawyer (2026): One-Time Bill of Sale PDF',
    description: 'Need just one state-compliant Vehicle or Property Bill of Sale PDF? Compare ClearBillOfSale ($14.90 one-time) vs Rocket Lawyer ($39.99/mo membership).',
    h1: 'ClearBillOfSale vs. Rocket Lawyer: Why Pay $39.99/mo for One Car Sale?',
    intro: 'Rocket Lawyer is built for businesses retaining ongoing attorney Q&A at $39.99/month (or $49.99 for a single non-member document). When you just need an airtight 50-state Vehicle, Boat, or Personal Property Bill of Sale with offline VIN validation, Federal Odometer Disclosure, and a Notary block, ClearBillOfSale delivers a clean 3-in-1 PDF pack for $14.90 one-time.',
    painPoints: [
      'Paying $49.99 per document or $39.99/month is overkill for a single private-party vehicle or trailer transaction.',
      'Long multi-page wizard forces account creation before you can even preview the final layout.',
      'Lacks specialized vehicle utilities like offline ISO-3779 VIN verification and state sales tax estimation.',
    ],
    rows: [
      { feature: 'Single Transaction Cost', us: '$14.90 one-time (unlimited edits & prints)', them: '$39.99/mo membership or $49.99 per doc' },
      { feature: 'Live Side-by-Side Document Preview', us: 'Instant real-time preview while typing', them: 'Hidden until end of wizard' },
      { feature: 'Zero Account / Zero PII Retention', us: '100% client-side in your browser', them: 'Mandatory Rocket Lawyer account' },
      { feature: 'Notary Block Auto-Detection (LA, MD, MT, NE, OH, WV)', us: 'Automatic state rule warning + 1-click block', them: 'Generic signature page' },
      { feature: 'Dual-Copy Buyer & Seller Pack', us: 'Built-in 1-click Dual-Copy PDF', them: 'Manual double printing' },
    ],
    verdict: 'Keep Rocket Lawyer for corporate retainers. For a clean, DMV-ready private-party Bill of Sale with unlimited bank-day edits on your phone or laptop, ClearBillOfSale is the clear win.',
  },
];

export const COMPARE_BY_SLUG: Record<string, ComparePage> = Object.fromEntries(COMPARES.map((c) => [c.slug, c]));
