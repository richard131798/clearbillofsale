import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const pinsDir = path.join(projectRoot, 'public', 'pins');
const queueDir = path.join(projectRoot, 'marketing', 'pinterest');

fs.mkdirSync(pinsDir, { recursive: true });
fs.mkdirSync(queueDir, { recursive: true });

const BOARD = 'Vehicle Bill of Sale Templates & DMV Checklists';
const PROFILE_URL = 'https://www.pinterest.com/clearbillofsale/';

function escXml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function metricFontSize(val) {
  const len = String(val || '').length;
  if (len <= 10) return 44;
  if (len <= 13) return 38;
  if (len <= 16) return 33;
  return 29;
}

const ACCENTS = {
  blue: {
    heroBg: '#162238',
    pillBg: '#2D3A52',
    labelColor: '#1D4ED8',
    stripBg: '#DBEAFE',
    stripText: '#1E40AF',
    checkBg: '#DBEAFE',
    checkText: '#1D4ED8',
    ctaBg: '#134EDB',
  },
  amber: {
    heroBg: '#0E192D',
    pillBg: '#273349',
    labelColor: '#B45309',
    stripBg: '#FEF3C7',
    stripText: '#92400E',
    checkBg: '#FEF3C7',
    checkText: '#B45309',
    ctaBg: '#0E192D',
  },
};

function renderClearBillPinSvg(pin) {
  const a = ACCENTS[pin.accent || 'blue'];
  const pillWidth = Math.min(580, Math.max(330, Math.round(pin.kicker.length * 14.6 + 62)));
  const titleSize = pin.titleLines.some((l) => l.length > 22) ? 60 : 66;
  const titleLineHeight = titleSize + 12;
  const titleStartY = 216;
  const subStartY = titleStartY + pin.titleLines.length * titleLineHeight + 10;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500" viewBox="0 0 1000 1500">
  <defs>
    <clipPath id="cardClip">
      <rect x="36" y="36" width="928" height="1428" rx="32"/>
    </clipPath>
    <filter id="softShadow" x="-5%" y="-5%" width="110%" height="110%">
      <feDropShadow dx="0" dy="8" stdDeviation="14" flood-color="#0F172A" flood-opacity="0.06"/>
    </filter>
  </defs>

  <!-- Outer Light Canvas -->
  <rect width="1000" height="1500" fill="#F8FAFC"/>

  <!-- Main Editorial Card -->
  <g filter="url(#softShadow)">
    <rect x="36" y="36" width="928" height="1428" rx="32" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
  </g>

  <!-- Clipped Top Navy Hero -->
  <g clip-path="url(#cardClip)">
    <rect x="36" y="36" width="928" height="416" fill="${a.heroBg}"/>
  </g>

  <!-- Kicker Pill + Brand -->
  <rect x="92" y="86" width="${pillWidth}" height="44" rx="22" fill="${a.pillBg}"/>
  <text x="120" y="114" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="19" font-weight="700" letter-spacing="1.4" fill="#E2E8F0">${escXml(pin.kicker)}</text>
  <text x="908" y="116" text-anchor="end" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="26" font-weight="700" fill="#FFFFFF">ClearBillOfSale</text>

  <!-- Serif Headline -->
  ${pin.titleLines
    .map(
      (line, idx) =>
        `<text x="92" y="${titleStartY + idx * titleLineHeight}" font-family="Georgia, serif" font-size="${titleSize}" font-weight="700" fill="#FFFFFF">${escXml(line)}</text>`
    )
    .join('\n  ')}

  <!-- Subtitle -->
  ${pin.subLines
    .map(
      (line, idx) =>
        `<text x="92" y="${subStartY + idx * 36}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="25" fill="#CBD5E1">${escXml(line)}</text>`
    )
    .join('\n  ')}

  <!-- Left Metric Card -->
  <rect x="92" y="494" width="396" height="136" rx="22" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
  <text x="122" y="540" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="1.2" fill="${a.labelColor}">${escXml(pin.card1Label)}</text>
  <text x="122" y="596" font-family="Georgia, serif" font-size="${metricFontSize(pin.card1Val)}" font-weight="700" fill="#0F172A">${escXml(pin.card1Val)}</text>

  <!-- Right Metric Card -->
  <rect x="512" y="494" width="396" height="136" rx="22" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
  <text x="542" y="540" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="1.2" fill="${a.labelColor}">${escXml(pin.card2Label)}</text>
  <text x="542" y="596" font-family="Georgia, serif" font-size="${metricFontSize(pin.card2Val)}" font-weight="700" fill="#0F172A">${escXml(pin.card2Val)}</text>

  <!-- Trust Strip -->
  <rect x="92" y="662" width="816" height="56" rx="16" fill="${a.stripBg}"/>
  <text x="500" y="697" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="21" font-weight="700" fill="${a.stripText}">✓ 50-State DMV Format · ✓ Federal Odometer Block · ✓ Instant PDF</text>

  <!-- 4 Checklist Rows -->
  ${pin.bullets
    .map((b, idx) => {
      const cy = 780 + idx * 60;
      return `<circle cx="110" cy="${cy - 8}" r="17" fill="${a.checkBg}"/>
  <text x="110" y="${cy - 1}" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="20" font-weight="700" fill="${a.checkText}">✓</text>
  <text x="146" y="${cy}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="24" font-weight="500" fill="#1E293B">${escXml(b)}</text>`;
    })
    .join('\n  ')}

  <!-- Primary CTA Button -->
  <rect x="92" y="1280" width="816" height="92" rx="22" fill="${a.ctaBg}"/>
  <text x="500" y="1337" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="31" font-weight="700" fill="#FFFFFF">${escXml(pin.cta)}</text>

  <!-- Footer -->
  <text x="500" y="1414" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="1.4" fill="#64748B">CLEARBILLOFSALE.COM · FREE STATE-SPECIFIC BILL OF SALE STUDIO</text>
</svg>`;
}

const PINS = [
  {
    day: 15,
    refCode: 'p15',
    date: '12/20/2026',
    isoDate: '2026-12-20',
    file: 'pin-15-georgia-bill-of-sale.png',
    path: '/states/georgia-bill-of-sale/',
    accent: 'blue',
    kicker: 'GEORGIA MVD · FORM T-7 GUIDE',
    titleLines: ['Georgia Vehicle Bill', 'of Sale Checklist'],
    subLines: [
      'Complete your Georgia Form T-7 cleanly, beat the',
      'strict 7-day title window & cancel plates on DRIVES.',
    ],
    card1Label: 'TRANSFER WINDOW',
    card1Val: '7 Days',
    card2Label: 'TAVT RATE',
    card2Val: '7.0% FMV',
    bullets: [
      'Aligned with Georgia DOR Form T-7 required fields',
      'Seller keeps GA plate & cancels on Georgia DRIVES',
      'Covers 1985 & older non-titled vehicles via Form T-7',
      'Includes As-Is clause & Federal 20-year odometer block',
    ],
    cta: 'Generate Georgia Bill of Sale →',
    pinTitle: 'Georgia Vehicle Bill of Sale PDF (Form T-7 + 7-Day TAVT Rules)',
    pinDesc:
      'Selling or buying a car privately in Georgia? Pair your title transfer with a Georgia Form T-7 aligned Bill of Sale PDF, remember the 7-day buyer window, and cancel your plate on Georgia DRIVES. #GeorgiaDMV #BillOfSale #GeorgiaCars #PrivateCarSale #UsedCars',
  },
  {
    day: 16,
    refCode: 'p16',
    date: '12/21/2026',
    isoDate: '2026-12-21',
    file: 'pin-16-ohio-bill-of-sale.png',
    path: '/states/ohio-bill-of-sale/',
    accent: 'amber',
    kicker: 'OHIO BMV · NOTARY REQUIRED',
    titleLines: ['Ohio Car Bill of Sale', '& Notary Checklist'],
    subLines: [
      'Ohio requires a notarized seller signature on the title —',
      'bring our matching Bill of Sale & jurat block to closing.',
    ],
    card1Label: 'TITLE NOTARY',
    card1Val: 'Mandatory',
    card2Label: 'TRANSFER WINDOW',
    card2Val: '30 Days',
    bullets: [
      'Auto-inserts Ohio Notary Public acknowledgment block',
      'Seller removes Ohio plates before handing over keys',
      'Protects agreed sale price & As-Is condition in writing',
      'Buyer transfers title at any County Clerk within 30 days',
    ],
    cta: 'Generate Ohio Bill of Sale →',
    pinTitle: 'Ohio Vehicle Bill of Sale PDF (Mandatory Notary Block & BMV Guide)',
    pinDesc:
      'Selling a used car in Ohio? Do not sign the title until you are in front of a Notary Public! Generate an Ohio Bill of Sale PDF with a matching notary jurat block and As-Is release free. #OhioBMV #BillOfSale #OhioCars #NotaryPublic #PrivateCarSale',
  },
  {
    day: 17,
    refCode: 'p17',
    date: '12/22/2026',
    isoDate: '2026-12-22',
    file: 'pin-17-north-carolina-bill-of-sale.png',
    path: '/states/north-carolina-bill-of-sale/',
    accent: 'amber',
    kicker: 'NORTH CAROLINA · NCDMV RULES',
    titleLines: ['North Carolina Bill', 'of Sale & Title Guide'],
    subLines: [
      'Pair your notarized NC title assignment with an As-Is',
      'Bill of Sale and turn in plates before dropping insurance.',
    ],
    card1Label: 'TITLE NOTARY',
    card1Val: 'Required',
    card2Label: 'HIGHWAY USE TAX',
    card2Val: '3.0% HUT',
    bullets: [
      'Reminder: seller signature on NC title MUST be notarized',
      'Includes MVR-180 federal odometer disclosure wording',
      'Turn in NC license plate BEFORE canceling auto insurance',
      '28-day buyer transfer window at NC License Plate Agency',
    ],
    cta: 'Generate NC Bill of Sale →',
    pinTitle: 'North Carolina Vehicle Bill of Sale PDF (Title Notary & Plate Rule)',
    pinDesc:
      'Selling a car privately in North Carolina? Get the seller title signature notarized, pair with a clean NC Bill of Sale PDF, and surrender your plate before dropping insurance to avoid NCDMV fines. #NCDMV #BillOfSale #NorthCarolina #PrivateCarSale #UsedCars',
  },
  {
    day: 18,
    refCode: 'p18',
    date: '12/23/2026',
    isoDate: '2026-12-23',
    file: 'pin-18-pennsylvania-bill-of-sale.png',
    path: '/states/pennsylvania-bill-of-sale/',
    accent: 'amber',
    kicker: 'PENNSYLVANIA · PENNDOT RULES',
    titleLines: ['Pennsylvania Car Bill', 'of Sale & Tag Agent'],
    subLines: [
      'In PA, buyer and seller must sign the title together at',
      'a PennDOT Authorized Tag Agent or Notary.',
    ],
    card1Label: 'TITLE SIGNING',
    card1Val: 'Tag Agent',
    card2Label: 'TRANSFER WINDOW',
    card2Val: '20 Days',
    bullets: [
      'Meet buyer at a PennDOT Authorized Agent for Form MV-4ST',
      'Locks in As-Is terms, deposit & exact handover timestamp',
      'Seller removes PA plate; buyer gets temp tag from agent',
      '6% state sales tax (7% Allegheny / 8% Philadelphia)',
    ],
    cta: 'Generate PA Bill of Sale →',
    pinTitle: 'Pennsylvania Vehicle Bill of Sale PDF (PennDOT Tag Agent Rules)',
    pinDesc:
      'Buying or selling a used car privately in Pennsylvania? Meet at a PennDOT Authorized Tag Agent for title transfer and protect both sides with a printable PA As-Is Bill of Sale PDF. #PennDOT #BillOfSale #Pennsylvania #UsedCarTips #PrivateSale',
  },
  {
    day: 19,
    refCode: 'p19',
    date: '12/24/2026',
    isoDate: '2026-12-24',
    file: 'pin-19-new-york-bill-of-sale.png',
    path: '/states/new-york-bill-of-sale/',
    accent: 'blue',
    kicker: 'NEW YORK DMV · MV-912 + DTF-802',
    titleLines: ['New York Vehicle', 'Bill of Sale Guide'],
    subLines: [
      'New York requires BOTH a Bill of Sale (MV-912) and',
      'DTF-802 tax form — plus FS-6T plate surrender receipt.',
    ],
    card1Label: 'NOTARY NEEDED',
    card1Val: 'No Notary',
    card2Label: 'DMV FORMS',
    card2Val: 'MV-912 / 802',
    bullets: [
      'Matches NY DMV Form MV-912 required vehicle fields',
      'Reminder to sign DTF-802 Statement of Transaction',
      'Surrender NY plates & get FS-6T BEFORE dropping coverage',
      '17-digit VIN validator + Federal 20-year odometer block',
    ],
    cta: 'Generate NY Bill of Sale →',
    pinTitle: 'New York Vehicle Bill of Sale PDF (MV-912, DTF-802 & Plate Rules)',
    pinDesc:
      'Selling a car privately in New York? Pair your NY MV-912 Bill of Sale with Form DTF-802 and surrender your plates for an FS-6T receipt before canceling insurance. Generate your clean PDF free. #NewYorkDMV #BillOfSale #NYCars #PrivateCarSale #DMVChecklist',
  },
  {
    day: 20,
    refCode: 'p20',
    date: '12/25/2026',
    isoDate: '2026-12-25',
    file: 'pin-20-illinois-bill-of-sale.png',
    path: '/states/illinois-bill-of-sale/',
    accent: 'blue',
    kicker: 'ILLINOIS ILSOS · VSD 703 + RUT-50',
    titleLines: ['Illinois Car Bill of', 'Sale & RUT-50 Guide'],
    subLines: [
      'Private car sales under $15K in Illinois pay flat RUT-50',
      'tax — mail Form VSD 703 Seller’s Report right away.',
    ],
    card1Label: 'TRANSFER WINDOW',
    card1Val: '20 Days',
    card2Label: 'PRIVATE TAX',
    card2Val: 'Flat RUT-50',
    bullets: [
      'Pairs cleanly with ILSOS Form VSD 703 Report of Sale',
      'Explains Illinois flat RUT-50 age-based private-party tax',
      'Seller removes Illinois license plates at handover',
      'Free instant printable PDF with As-Is & odometer blocks',
    ],
    cta: 'Generate Illinois Bill of Sale →',
    pinTitle: 'Illinois Vehicle Bill of Sale PDF (VSD 703 & Flat RUT-50 Tax)',
    pinDesc:
      'Selling a vehicle privately in Illinois? Use our clean Illinois Bill of Sale PDF alongside ILSOS Form VSD 703, keep your license plates, and check flat RUT-50 private-party use tax rules. #IllinoisDMV #BillOfSale #ChicagoCars #PrivateCarSale #UsedCars',
  },
  {
    day: 21,
    refCode: 'p21',
    date: '12/26/2026',
    isoDate: '2026-12-26',
    file: 'pin-21-michigan-bill-of-sale.png',
    path: '/states/michigan-bill-of-sale/',
    accent: 'blue',
    kicker: 'MICHIGAN SOS · 15-DAY TRANSFER',
    titleLines: ['Michigan Vehicle', 'Bill of Sale Checklist'],
    subLines: [
      'Protect yourself from civil liability in Michigan — keep',
      'a signed Bill of Sale and copy of the assigned title.',
    ],
    card1Label: 'TRANSFER WINDOW',
    card1Val: '15 Days',
    card2Label: 'STATE TAX',
    card2Val: '6.0% Sales',
    bullets: [
      'Documents seller title assignment & exact sale timestamp',
      'Seller removes Michigan license plates at closing',
      'Reminds buyer to bring MI No-Fault insurance to SOS',
      'No notary needed — instant clean typed or blank PDF',
    ],
    cta: 'Generate Michigan Bill of Sale →',
    pinTitle: 'Michigan Vehicle Bill of Sale PDF (15-Day SOS Transfer Checklist)',
    pinDesc:
      'Selling a car privately in Michigan? Michigan holds sellers liable if the title is not properly assigned—protect yourself with a signed Michigan Bill of Sale PDF and handover timestamp. #MichiganSOS #BillOfSale #MichiganCars #PrivateCarSale #DMVGuide',
  },
  {
    day: 22,
    refCode: 'p22',
    date: '12/27/2026',
    isoDate: '2026-12-27',
    file: 'pin-22-virginia-bill-of-sale.png',
    path: '/states/virginia-bill-of-sale/',
    accent: 'blue',
    kicker: 'VIRGINIA DMV · FORM SUT-1 GUIDE',
    titleLines: ['Virginia Car Bill of', 'Sale & SUT-1 Guide'],
    subLines: [
      'Pair your Virginia Bill of Sale with Form SUT-1 and',
      'report sold online before canceling auto insurance.',
    ],
    card1Label: 'SALES & USE TAX',
    card1Val: '4.15% SUT',
    card2Label: 'TRANSFER WINDOW',
    card2Val: '30 Days',
    bullets: [
      'Supports Virginia Form SUT-1 price certification rules',
      'Deactivate VA registration online before dropping policy',
      'Seller keeps Virginia plates; no notary required',
      'Includes 17-digit VIN check & Federal odometer section',
    ],
    cta: 'Generate Virginia Bill of Sale →',
    pinTitle: 'Virginia Vehicle Bill of Sale PDF (Form SUT-1 & 4.15% Tax Rules)',
    pinDesc:
      'Selling a vehicle privately in Virginia? Generate a clean Virginia Bill of Sale PDF, check when Form SUT-1 is needed for below-NADA prices, and report sold online before canceling insurance. #VirginiaDMV #BillOfSale #VirginiaCars #PrivateCarSale #UsedCars',
  },
  {
    day: 23,
    refCode: 'p23',
    date: '12/28/2026',
    isoDate: '2026-12-28',
    file: 'pin-23-washington-bill-of-sale.png',
    path: '/states/washington-bill-of-sale/',
    accent: 'blue',
    kicker: 'WASHINGTON DOL · TD-420-065',
    titleLines: ['Washington Vehicle', 'Bill of Sale Guide'],
    subLines: [
      'File your WA DOL Report of Sale within 5 business days',
      'and remove Washington plates to stop toll liability.',
    ],
    card1Label: 'REPORT OF SALE',
    card1Val: '5 Bus. Days',
    card2Label: 'BUYER DEADLINE',
    card2Val: '15 Days',
    bullets: [
      'Matches Washington DOL Form TD-420-065 field structure',
      'Seller MUST remove Washington license plates at sale',
      'Warns buyer of $50 Day-16 late title transfer penalty',
      'Free instant PDF — no notary required in Washington',
    ],
    cta: 'Generate WA Bill of Sale →',
    pinTitle: 'Washington Vehicle Bill of Sale PDF (TD-420-065 & 5-Day Report)',
    pinDesc:
      'Selling a car privately in Washington? Generate a WA DOL Form TD-420-065 aligned Bill of Sale PDF, remove your plates at sale, and file your Report of Sale online within 5 business days. #WashingtonDOL #BillOfSale #SeattleCars #PrivateCarSale #UsedCars',
  },
  {
    day: 24,
    refCode: 'p24',
    date: '12/29/2026',
    isoDate: '2026-12-29',
    file: 'pin-24-arizona-bill-of-sale.png',
    path: '/states/arizona-bill-of-sale/',
    accent: 'blue',
    kicker: 'ARIZONA MVD · 0% PRIVATE TAX',
    titleLines: ['Arizona Vehicle Bill', 'of Sale (Form 48-2004)'],
    subLines: [
      'Private-party car sales in Arizona pay 0% sales tax —',
      'no notary required since eTitle modernization.',
    ],
    card1Label: 'PRIVATE TAX',
    card1Val: '0% · Exempt',
    card2Label: 'SOLD NOTICE',
    card2Val: '10 Days',
    bullets: [
      'Aligned with Arizona MVD Form 48-2004 requirements',
      '0% Transaction Privilege Tax on private-party car sales',
      'Seller removes AZ plates & files ADOT Sold Notice online',
      'Clean printable PDF with As-Is clause & odometer block',
    ],
    cta: 'Generate Arizona Bill of Sale →',
    pinTitle: 'Arizona Vehicle Bill of Sale PDF (Form 48-2004 & 0% Private Tax)',
    pinDesc:
      'Buying or selling a car privately in Arizona? Enjoy 0% private-party sales tax and no mandatory notary—just complete an AZ Form 48-2004 aligned Bill of Sale PDF and file your ADOT Sold Notice. #ArizonaMVD #BillOfSale #PhoenixCars #PrivateCarSale #UsedCars',
  },
  {
    day: 25,
    refCode: 'p25',
    date: '12/30/2026',
    isoDate: '2026-12-30',
    file: 'pin-25-as-is-vehicle-clause-guide.png',
    path: '/guides/as-is-vehicle-bill-of-sale-clause-guide/',
    accent: 'amber',
    kicker: 'UCC § 2-316 · LEGAL PROTECTION',
    titleLines: ['As-Is Car Bill of Sale', 'Clause & 3 Limits'],
    subLines: [
      'Use conspicuous "AS-IS, WHERE-IS" wording to stop',
      'post-sale repair claims — plus 3 things it cannot waive.',
    ],
    card1Label: 'LEGAL STANDARD',
    card1Val: 'UCC § 2-316',
    card2Label: 'EXCEPTIONS',
    card2Val: '3 Limits',
    bullets: [
      'Copy-ready ALL-CAPS "AS-IS, WHERE-IS" disclaimer text',
      'Cannot waive odometer fraud, active liens, or CA smog',
      'Buyer acknowledges test drive & inspection acceptance',
      'Auto-embedded inside every ClearBillOfSale PDF form',
    ],
    cta: 'Copy Enforceable As-Is Clause →',
    pinTitle: 'As-Is Vehicle Bill of Sale Clause: Exact Wording & 3 Legal Limits',
    pinDesc:
      'Selling a used car privately? Protect yourself from post-sale repair disputes with enforceable UCC § 2-316 "AS-IS, WHERE-IS" Bill of Sale language—and know the 3 legal exceptions it cannot waive. #BillOfSale #AsIsClause #SellYourCar #PrivateCarSale #CarLaw',
  },
  {
    day: 26,
    refCode: 'p26',
    date: '12/31/2026',
    isoDate: '2026-12-31',
    file: 'pin-26-sell-car-with-lien-payoff.png',
    path: '/guides/sell-car-with-a-lien-payoff-guide/',
    accent: 'blue',
    kicker: 'FINANCED CAR · BANK CLOSING',
    titleLines: ['How to Sell a Car', 'With a Loan / Lien'],
    subLines: [
      'Close a financed private car sale safely: 10-day lender',
      'payoff quote, bank branch closing & lien release letter.',
    ],
    card1Label: 'PAYOFF QUOTE',
    card1Val: '10-Day Good',
    card2Label: 'CLOSING SPOT',
    card2Val: 'Bank Branch',
    bullets: [
      'Request an official 10-day lender payoff letter first',
      'Meet buyer inside your bank or credit union to pay off',
      'Document lender name, payoff amount & title mail date',
      'Download a Lien-Payoff ready Vehicle Bill of Sale PDF',
    ],
    cta: 'Read Lien Payoff Checklist →',
    pinTitle: 'How to Sell a Car With a Loan or Lien Privately (Step-by-Step)',
    pinDesc:
      'Still owe money on your car loan? You can still sell privately for thousands more than dealer trade-in. Follow this safe 10-day payoff quote, bank closing, and Lien-Payoff Bill of Sale guide. #SellYourCar #AutoLoan #CarLien #PrivateCarSale #PersonalFinance',
  },
  {
    day: 27,
    refCode: 'p27',
    date: '01/01/2027',
    isoDate: '2027-01-01',
    file: 'pin-27-buying-car-out-of-state.png',
    path: '/guides/buying-a-car-out-of-state-privately/',
    accent: 'blue',
    kicker: 'CROSS-BORDER · DMV CHECKLIST',
    titleLines: ['Buying a Car Out', 'of State Privately'],
    subLines: [
      'Know which state gets your sales tax, how to drive',
      'home legally with a transit tag & VIN inspection rules.',
    ],
    card1Label: 'SALES TAX PAID',
    card1Val: 'Home State',
    card2Label: 'DRIVE HOME',
    card2Val: 'Temp Permit',
    bullets: [
      'You pay vehicle sales tax in YOUR home registration state',
      'Get a 15-to-30 day transit permit before driving home',
      'Check if your home DMV requires physical VIN verification',
      'Bring a clean Bill of Sale + signed title from seller’s state',
    ],
    cta: 'View Out-of-State Checklist →',
    pinTitle: 'Buying a Used Car Out of State Privately (Tax, Temp Tag & VIN)',
    pinDesc:
      'Found a great private-party car across state lines? Learn where you pay sales tax (your home state!), how to get a legal transit permit, and which paperwork your DMV will require at home. #CarBuyingTips #OutOfStateCar #UsedCars #DMVChecklist #BillOfSale',
  },
  {
    day: 28,
    refCode: 'p28',
    date: '01/02/2027',
    isoDate: '2027-01-02',
    file: 'pin-28-vin-check-digit-decoder.png',
    path: '/calculators/vin-check-digit-decoder/',
    accent: 'blue',
    kicker: 'ISO-3779 · FREE VIN VALIDATOR',
    titleLines: ['17-Digit VIN Check', 'Digit Validator'],
    subLines: [
      'Catch typos (0 vs O, 1 vs I, 5 vs S) before signing a',
      'Bill of Sale and verify Position-10 federal odometer status.',
    ],
    card1Label: 'POSITION 9',
    card1Val: 'Mod-11 Math',
    card2Label: 'POSITION 10',
    card2Val: 'Model Year',
    bullets: [
      'Instant ISO-3779 mathematical Position-9 check digit test',
      'Auto-flags 2011+ cars needing 20-year odometer disclosure',
      'Prevents costly DMV title rejections from 1 mistyped digit',
      '100% browser-local, free & unlimited VIN validations',
    ],
    cta: 'Validate Your 17-Digit VIN →',
    pinTitle: 'Free 17-Digit VIN Check-Digit Decoder & Odometer Rule Checker',
    pinDesc:
      'One wrong digit in a 17-character VIN can get your title rejected at the DMV. Validate Position-9 ISO-3779 check math and Position-10 model year odometer rules free before signing your Bill of Sale. #VINCheck #UsedCarBuying #BillOfSale #DMVTips #CarChecklist',
  },
  {
    day: 29,
    refCode: 'p29',
    date: '01/03/2027',
    isoDate: '2027-01-03',
    file: 'pin-29-gift-vehicle-bill-of-sale.png',
    path: '/types/gift-vehicle-bill-of-sale/',
    accent: 'blue',
    kicker: 'FAMILY TRANSFER · $0 GIFT PDF',
    titleLines: ['Family Gift ($0) Car', 'Bill of Sale Template'],
    subLines: [
      'Transfer a car to a spouse, child, or parent cleanly with',
      '$0 love-and-affection wording for DMV gift tax exemption.',
    ],
    card1Label: 'CONSIDERATION',
    card1Val: '$0 · Gift',
    card2Label: 'ODOMETER BLOCK',
    card2Val: 'Included',
    bullets: [
      'Formal "$0 / Love & Affection" family gift consideration',
      'Helps qualify for immediate-family DMV sales tax exemption',
      'Includes Federal 20-year odometer & optional Notary block',
      'Instant free printable PDF ready for DMV counter filing',
    ],
    cta: 'Create Free Gift Bill of Sale →',
    pinTitle: 'Free Family Gift ($0) Vehicle Bill of Sale PDF (DMV Tax Exemption)',
    pinDesc:
      'Gifting a car to your son, daughter, spouse, or parent? Generate a $0 Family Gift Vehicle Bill of Sale PDF with love-and-affection consideration language, odometer block, and notary option free. #GiftVehicle #BillOfSale #FamilyCar #DMVForms #PrintablePDF',
  },
];

const generatedManifestEntries = [];
const queueEntries = [];

for (const pin of PINS) {
  const svg = renderClearBillPinSvg(pin);
  const outPng = path.join(pinsDir, pin.file);
  execFileSync('/opt/homebrew/bin/rsvg-convert', ['-w', '1000', '-h', '1500', '-f', 'png', '-o', outPng], {
    input: Buffer.from(svg, 'utf8'),
  });
  const bytes = fs.statSync(outPng).size;
  const link = `https://clearbillofsale.com${pin.path}`;
  const destinationUrl = `${link}?r=${pin.refCode}`;
  const img = `https://clearbillofsale.com/pins/${pin.file}`;

  generatedManifestEntries.push({
    id: pin.refCode,
    file: pin.file,
    cdnUrl: img,
    title: pin.pinTitle,
    description: pin.pinDesc,
    destinationUrl,
    board: BOARD,
    bytes,
  });

  queueEntries.push({
    id: `cbs-day-${String(pin.day).padStart(2, '0')}`,
    date: pin.date,
    isoDate: pin.isoDate,
    key: pin.pinTitle.slice(0, 26).trim(),
    file: `projects/clearbillofsale/public/pins/${pin.file}`,
    img,
    title: pin.pinTitle,
    desc: pin.pinDesc,
    link,
    destinationUrl,
    refCode: pin.refCode,
    board: BOARD,
    profileUrl: PROFILE_URL,
  });

  console.log(`✓ Generated ${pin.file} (${bytes} bytes)`);
}

// Write queue_day15_29.json
const queuePath = path.join(queueDir, 'queue_day15_29.json');
fs.writeFileSync(queuePath, JSON.stringify(queueEntries, null, 2) + '\n', 'utf8');
console.log(`✓ Wrote ${queuePath} (${queueEntries.length} items)`);

// Update public/pins/manifest.json (preserve p1..p14, upsert p15..p29)
const manifestPath = path.join(pinsDir, 'manifest.json');
const existingManifest = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  : { site: 'clearbillofsale.com', pins: [] };
const existingById = new Map((existingManifest.pins || []).map((p) => [p.id, p]));
for (const entry of generatedManifestEntries) {
  existingById.set(entry.id, entry);
}
const mergedPins = Array.from(existingById.values()).sort(
  (a, b) => Number(String(a.id).replace(/\D/g, '')) - Number(String(b.id).replace(/\D/g, ''))
);
fs.writeFileSync(
  manifestPath,
  JSON.stringify(
    {
      site: 'clearbillofsale.com',
      generatedAt: new Date().toISOString(),
      count: mergedPins.length,
      pins: mergedPins,
    },
    null,
    2
  ) + '\n',
  'utf8'
);
console.log(`✓ Updated ${manifestPath} (total ${mergedPins.length} pins)`);
