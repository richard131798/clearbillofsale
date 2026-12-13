import { STATE_BY_CODE, type StateRule } from './states';

export type AssetKey = 'used-car' | 'boat-watercraft' | 'trailer';

export interface AssetDefinition {
  key: AssetKey;
  builderType: 'car' | 'boat' | 'trailer';
  name: string;
  shortName: string;
  titleNoun: string;
  identifierLabel: string;
  identifierFormat: string;
  identifierExample: string;
  odometerPolicy: string;
  mandatoryClauses: string[];
  inspectionNotes: string;
  typePageHref: string;
}

export interface StateAssetSpecifics {
  agency: string;
  officialForm: string;
  titleThreshold: string;
  taxStructure: string;
  notaryDetail: string;
  transferWindowDays: number;
  tagAndTransportRule: string;
  inspectionOrSmogRule: string;
  lienAndVerificationNote: string;
  pitfallWarning: string;
  extraFaq: { q: string; a: string };
}

export interface StateAssetCombo {
  slug: string;
  stateSlugShort: string;
  stateCode: string;
  state: StateRule;
  assetKey: AssetKey;
  asset: AssetDefinition;
  specifics: StateAssetSpecifics;
  seoTitle: string;
  seoDescription: string;
  asIsClause: string;
  checklist: string[];
  faqs: { q: string; a: string }[];
}

export const ASSET_DEFINITIONS: Record<AssetKey, AssetDefinition> = {
  'used-car': {
    key: 'used-car',
    builderType: 'car',
    name: 'Used Car & Truck',
    shortName: 'Used Car',
    titleNoun: 'Used Car',
    identifierLabel: '17-Digit VIN',
    identifierFormat: '17-character ISO-3779 Vehicle Identification Number (excludes I, O, Q; Position 9 is a mathematical check digit)',
    identifierExample: '2T3P1RFV1KW014829',
    odometerPolicy: 'Federal 20-year odometer disclosure (49 CFR § 580.17) applies to all Model Year 2011 and newer passenger vehicles and light trucks under 16,000 lbs GVWR through 2031. Vehicles from Model Year 2010 and older are federally exempt.',
    mandatoryClauses: [
      'Full 17-digit VIN verified against both the dashboard plate and driver door-jamb sticker',
      'Exact odometer mileage reading and 49 CFR § 580 accuracy certification (Actual, Exceeds Mechanical Limits, or Not Actual)',
      'Purchase price written in both numeric digits ($XX,XXX.00) and check-style words to block post-signing tampering',
      'Explicit AS-IS, WHERE-IS warranty disclaimer paired with a Seller Title Authority and Lien-Free warranty',
      'Date and exact handover timestamp to sever post-sale toll, camera ticket, and towing liability',
    ],
    inspectionNotes: 'Check whether the seller must supply a current emissions or safety certificate prior to closing, and verify title brand status (Clean, Salvage, Rebuilt, or Flood) before releasing funds.',
    typePageHref: '/types/car-bill-of-sale/',
  },
  'boat-watercraft': {
    key: 'boat-watercraft',
    builderType: 'boat',
    name: 'Boat & Watercraft',
    shortName: 'Boat & Watercraft',
    titleNoun: 'Boat',
    identifierLabel: '12-Char Hull ID (HIN)',
    identifierFormat: '12-character USCG Hull Identification Number stamped on the starboard transom (plus outboard motor serial number and separate trailer VIN)',
    identifierExample: 'BWCE4821D818',
    odometerPolicy: 'Motorboats are exempt from federal 49 CFR § 580 highway odometer rules, but recording engine hours (or ECM scan hours) and outboard motor serial numbers protects both buyer and seller from mechanical disputes.',
    mandatoryClauses: [
      '12-character Hull Identification Number (HIN), vessel length (ft), hull material, and current state registration numbers',
      'Separate line-item listing for outboard motor make, horsepower (HP), and serial number',
      'Separate price allocation between vessel hull, outboard motor, and boat trailer (taxed by separate agencies in most states)',
      'Seller warranty confirming zero maritime liens, bank loans, or unpaid slip/storage balances',
      'AS-IS marine condition clause noting sea-trial completion or waiver and included electronics/safety gear',
    ],
    inspectionNotes: 'Verify the HIN on the starboard transom matches the registration card and title, confirm USCG documentation status if over 5 net tons, and inspect the trailer VIN separately.',
    typePageHref: '/types/boat-bill-of-sale/',
  },
  trailer: {
    key: 'trailer',
    builderType: 'trailer',
    name: 'Utility, Cargo & Boat Trailer',
    shortName: 'Trailer',
    titleNoun: 'Trailer',
    identifierLabel: 'Trailer VIN / Serial #',
    identifierFormat: '17-digit NHTSA trailer VIN stamped on the tongue frame or manufacturer plate (or state-assigned serial number for homemade trailers)',
    identifierExample: '16VNX1629N2048192',
    odometerPolicy: 'Non-motorized utility, enclosed cargo, flatbed, and boat trailers have no odometer and are exempt from 49 CFR § 580 odometer disclosure. Document GVWR (Gross Vehicle Weight Rating), empty weight, and axle count instead.',
    mandatoryClauses: [
      'Trailer 17-digit VIN or manufacturer serial number verified directly on the frame tongue plate',
      'Gross Vehicle Weight Rating (GVWR in lbs), empty/unladen weight (lbs), trailer length (ft), and single vs tandem axle count',
      'Clear statement of whether a Certificate of Title, Manufacturer Certificate of Origin (MCO), or prior registration receipt transfers at closing',
      'Seller lien-free ownership warranty and AS-IS mechanical disclaimer covering tires, wheel bearings, wiring, and electric/surge brakes',
      'Handover date and time plus buyer confirmation of safe hitching, safety chains, and breakaway battery check',
    ],
    inspectionNotes: 'Check whether your state titles trailers by GVWR or empty weight, bring a certified public scale weight ticket if the trailer is title-exempt or homemade, and verify brake lights before towing.',
    typePageHref: '/types/trailer-bill-of-sale/',
  },
};

export const TOP_10_STATES: { code: string; slugShort: string }[] = [
  { code: 'TX', slugShort: 'texas' },
  { code: 'CA', slugShort: 'california' },
  { code: 'FL', slugShort: 'florida' },
  { code: 'OH', slugShort: 'ohio' },
  { code: 'GA', slugShort: 'georgia' },
  { code: 'NC', slugShort: 'north-carolina' },
  { code: 'PA', slugShort: 'pennsylvania' },
  { code: 'IL', slugShort: 'illinois' },
  { code: 'VA', slugShort: 'virginia' },
  { code: 'AZ', slugShort: 'arizona' },
];

const SPECIFICS_MAP: Record<string, Record<AssetKey, StateAssetSpecifics>> = {
  TX: {
    'used-car': {
      agency: 'Texas Department of Motor Vehicles (TxDMV) & County Tax Assessor-Collector',
      officialForm: 'Bill of Sale + Form 130-U (Application for Texas Title) + Form VTR-346',
      titleThreshold: 'All street-legal cars, trucks, and SUVs require a signed Texas Certificate of Title plus Form 130-U signed by both parties.',
      taxStructure: '6.25% Motor Vehicle Sales Tax calculated on the greater of the purchase price or 80% of Standard Presumptive Value (SPV), unless a certified appraisal (Form 14-128) is filed.',
      notaryDetail: 'Notary is not required for standard Texas vehicle sales or Form 130-U (only required on Form 14-317 for $10 family gift transfers).',
      transferWindowDays: 30,
      tagAndTransportRule: 'Seller should unscrew Texas license plates and remove the windshield registration sticker at closing. Buyer may purchase a 30-day TxDMV temporary transit permit online to drive legally.',
      inspectionOrSmogRule: 'Texas eliminated non-commercial safety inspections in 2025, but 17 urban counties (including Harris, Dallas, Tarrant, Travis, and Bexar in late 2026) still enforce annual emissions testing.',
      lienAndVerificationNote: 'If a lien appears on the Texas title, require an original signed Form VTR-266 (Release of Lien) or stamped lender release on letterhead before paying.',
      pitfallWarning: 'Filing Form VTR-346 (Vehicle Transfer Notification) online within 30 days is the only legal shield that stops NTTA, TxTag, and HCTRA toll bills from billing the seller.',
      extraFaq: {
        q: 'How does Texas 80% Standard Presumptive Value (SPV) affect my used car Bill of Sale?',
        a: 'Even if your Texas Bill of Sale lists a lower negotiated price, the county tax office collects 6.25% tax on 80% of the vehicle SPV unless you submit a licensed dealer or adjuster appraisal on Form 14-128 within 30 days.',
      },
    },
    'boat-watercraft': {
      agency: 'Texas Parks and Wildlife Department (TPWD) + TxDMV (for trailer)',
      officialForm: 'Form PWD 143 (Vessel/Boat), Form PWD 144 (Outboard Motor) & PWD 314 Bill of Sale',
      titleThreshold: 'Texas titles BOTH vessels (all motorized boats and sailboats 14 ft or longer) AND outboard motors separately through TPWD. Non-motorized canoes/kayaks under 14 ft are exempt.',
      taxStructure: '6.25% Boat and Boat Motor Sales Tax collected by TPWD on the vessel and outboard motor; boat trailers are taxed separately at 6.25% by the County Tax Assessor under TxDMV.',
      notaryDetail: 'Notary is not required on standard Texas TPWD vessel and motor bills of sale, though signatures must match the exact legal names printed on the TPWD titles.',
      transferWindowDays: 20,
      tagAndTransportRule: 'Texas TX-registration numbers remain assigned to the boat hull; buyer updates registration with TPWD within 20 working days to avoid late penalties ($35+ escalating).',
      inspectionOrSmogRule: 'Verify the 12-character HIN on the transom and the outboard serial plate match both TPWD titles; missing or altered HINs require a TPWD Game Warden inspection.',
      lienAndVerificationNote: 'Check both the boat title AND the separate outboard motor title for active liens, because lenders frequently record liens on each TPWD title independently.',
      pitfallWarning: 'Combining boat, motor, and trailer into one lump-sum price causes immediate delays because TPWD processes the boat and motor while the County Tax Office processes the trailer separately.',
      extraFaq: {
        q: 'Why must a Texas boat Bill of Sale separate the hull, outboard motor, and trailer?',
        a: 'Texas issues distinct TPWD titles for the boat hull (PWD 143) and outboard motor (PWD 144), while the boat trailer is registered through TxDMV (Form 130-U). Itemizing each price prevents double taxation across agencies.',
      },
    },
    trailer: {
      agency: 'Texas Department of Motor Vehicles (TxDMV) & County Tax Assessor-Collector',
      officialForm: 'Bill of Sale + Form 130-U (if >4,000 lbs GVWR) or Registration Receipt',
      titleThreshold: 'Trailers with a GVWR over 4,000 lbs MUST be titled in Texas. Utility and boat trailers at or under 4,000 lbs GVWR are title-exempt and transfer via signed Bill of Sale plus prior registration receipt.',
      taxStructure: '6.25% Texas Motor Vehicle Sales Tax applies to both titled (>4,000 lbs GVWR) and non-titled utility trailers based on the documented purchase price.',
      notaryDetail: 'Notary is not required on a Texas trailer Bill of Sale or Form 130-U.',
      transferWindowDays: 30,
      tagAndTransportRule: 'Seller keeps the trailer license plate; buyer should obtain a TxDMV 5-day transit permit or register at the county tax office within 30 days ($25+ late fee after Day 30).',
      inspectionOrSmogRule: 'Trailers with a gross weight over 7,500 lbs still require commercial safety inspection and working brakes on all wheels; trailers over 4,500 lbs require brakes and breakaway switches.',
      lienAndVerificationNote: 'For title-exempt trailers under 4,000 lbs GVWR, demand the seller’s prior Texas registration receipt and inspect the tongue VIN plate; homemade trailers need Form VTR-141 and a certified weight ticket.',
      pitfallWarning: 'Buying a non-titled Texas utility trailer without the seller’s previous registration receipt and empty weight specification can force a certified scale trip and VIN inspection.',
      extraFaq: {
        q: 'What weight threshold requires a trailer title in Texas?',
        a: 'Texas requires a Certificate of Title for any utility, cargo, or boat trailer with a Gross Vehicle Weight Rating (GVWR) exceeding 4,000 lbs. Lighter trailers at 4,000 lbs GVWR or less are non-titled and transfer by Bill of Sale plus prior registration.',
      },
    },
  },
  CA: {
    'used-car': {
      agency: 'California Department of Motor Vehicles (CA DMV)',
      officialForm: 'Form REG 135 (Bill of Sale) + Form REG 138 (Release of Liability) + Pink Slip',
      titleThreshold: 'Every private-party car, truck, or SUV transfer in California requires the signed Certificate of Title (Pink Slip), Form REG 135 Bill of Sale, and odometer certification (REG 262 if title lacks an odometer box).',
      taxStructure: '7.25% statewide base use tax plus local district taxes (7.25% to 10.75% total) calculated strictly on the buyer’s California ZIP code.',
      notaryDetail: 'Notary is not required on California Form REG 135 or standard California vehicle title transfers.',
      transferWindowDays: 10,
      tagAndTransportRule: 'Standard sequential California license plates remain with the vehicle at sale. Seller removes only personalized or special-interest plates and files REG 138 online within 5 days.',
      inspectionOrSmogRule: 'Under California Vehicle Code § 24007(b)(2), the SELLER is legally responsible for supplying a passing Smog Check certificate issued within 90 days of sale for gas vehicles over 4 model years old (1975 and older exempt).',
      lienAndVerificationNote: 'If a bank is listed as Legal Owner on the Pink Slip, the lender must sign Line 2 or issue a notarized Form REG 166 (Lien Satisfied) before CA DMV releases title.',
      pitfallWarning: 'Writing "As-Is" on a California Bill of Sale does NOT waive the seller’s statutory duty to provide a valid 90-day Smog Certificate; buyers can sue in small claims court for smog repair costs or rescission.',
      extraFaq: {
        q: 'Can a California seller skip the Smog Check by writing "As-Is" on the Bill of Sale?',
        a: 'No. California law places the smog obligation squarely on the seller for qualifying gas and diesel vehicles. Even an explicit As-Is clause cannot override Vehicle Code § 24007 unless the car is transferred as non-operational salvage/junk or within immediate family.',
      },
    },
    'boat-watercraft': {
      agency: 'California DMV (Vessel Registration Unit) & Division of Boating and Waterways',
      officialForm: 'Form REG 135 (Bill of Sale) + Certificate of Ownership + Form BOAT 101',
      titleThreshold: 'All undocumented motorized vessels and sailboats longer than 8 feet must be titled and registered with California DMV, displaying permanent CF registration numbers.',
      taxStructure: '7.25% to 10.75% California Use Tax based on the buyer’s county of residence; separate the boat price from the boat trailer price for clean CA DMV accounting.',
      notaryDetail: 'Notary is not required on California vessel Bills of Sale or Certificate of Ownership transfers.',
      transferWindowDays: 10,
      tagAndTransportRule: 'The California CF registration number stays permanently assigned to the vessel hull. Seller must file a Notice of Transfer and Release of Liability (REG 138) within 5 days.',
      inspectionOrSmogRule: 'Boats are exempt from Smog Checks, but freshwater vessels operating in California require a current Quagga/Zebra Mussel Fee sticker (Mussel Fee) alongside biennial registration.',
      lienAndVerificationNote: 'Confirm the 12-character HIN on the transom matches the CA DMV Certificate of Ownership and verify zero recorded marine liens or county unsecured property tax holds.',
      pitfallWarning: 'California county assessors bill annual unsecured property tax on boats owned on January 1; failing to file REG 138 within 5 days keeps the seller on next year’s county tax roll.',
      extraFaq: {
        q: 'Does a California boat keep its CF number after a private sale?',
        a: 'Yes. Just like standard California sequential car plates, the CF vessel number remains with the boat hull. The buyer has 10 days to submit the signed Certificate of Ownership and REG 135 Bill of Sale to CA DMV.',
      },
    },
    trailer: {
      agency: 'California Department of Motor Vehicles (CA DMV)',
      officialForm: 'Form REG 135 (Bill of Sale) + Form REG 4017 (Permanent Trailer Identification)',
      titleThreshold: 'All utility, cargo, and boat trailers operated on California highways must be titled and registered under the Permanent Trailer Identification (PTI) program regardless of weight.',
      taxStructure: '7.25% to 10.75% California Use Tax on purchase price plus PTI transfer fee ($15) and 5-year PTI renewal fee ($20–$25).',
      notaryDetail: 'Notary is not required on California Form REG 135 or PTI trailer transfers.',
      transferWindowDays: 10,
      tagAndTransportRule: 'California PTI plates stay with the trailer permanently. Buyer transfers ownership within 10 days; seller submits REG 138 online within 5 days.',
      inspectionOrSmogRule: 'Trailers with a gross weight of 1,500 lbs or more require independent brakes under California Vehicle Code § 26303; out-of-state or homemade trailers require a CA DMV/CHP VIN verification (Form REG 31).',
      lienAndVerificationNote: 'Note that CA DMV does NOT automatically mail paper titles for PTI trailers unless specifically requested; confirm whether the seller holds a paper title or must file REG 227 (Duplicate Title/Transfer).',
      pitfallWarning: 'Many California PTI trailer owners never received a paper title because PTI issues electronic records by default—use REG 227 with REG 135 if no paper Certificate of Ownership exists.',
      extraFaq: {
        q: 'Why does a used California utility trailer often have no paper Pink Slip?',
        a: 'Under California’s Permanent Trailer Identification (PTI) program, DMV maintains an electronic title record unless the owner paid extra for a paper title. Sellers without a paper title transfer ownership using Form REG 227 paired with a signed REG 135 Bill of Sale.',
      },
    },
  },
  FL: {
    'used-car': {
      agency: 'Florida Highway Safety and Motor Vehicles (FLHSMV) & County Tax Collector',
      officialForm: 'Form HSMV 82050 (Notice of Sale / Bill of Sale) + Title Assignment',
      titleThreshold: 'All motor vehicles sold privately in Florida require an assigned Florida Certificate of Title (paper or electronic e-Title converted at the Tax Collector) plus HSMV 82050.',
      taxStructure: '6.0% Florida state sales tax plus 0.5% to 1.5% county discretionary surtax (surtax applies only to the first $5,000 of the purchase price).',
      notaryDetail: 'Notary is not required on Florida HSMV 82050; both parties sign under Florida’s statutory perjury declaration.',
      transferWindowDays: 30,
      tagAndTransportRule: 'Florida license plates ALWAYS remain with the seller. Never allow a buyer to drive away with your Florida tag attached; surrender or transfer it before canceling PIP/PDL insurance.',
      inspectionOrSmogRule: 'Florida has no statewide emissions or annual safety inspection, but out-of-state vehicles entering Florida require a physical VIN and odometer verification (Form HSMV 82042).',
      lienAndVerificationNote: 'Verify e-Title status on the FLHSMV MyDMV Portal before closing; if the title is electronic, meet the buyer at a Florida County Tax Collector office for same-day transfer.',
      pitfallWarning: 'Dropping Florida auto insurance before surrendering your plate or submitting HSMV 82050 triggers an automatic driver license suspension and a $150–$500 reinstatement fee.',
      extraFaq: {
        q: 'How do I close a private car sale in Florida if the seller has an electronic e-Title?',
        a: 'Either have the seller order a paper title through MyDMV Portal before closing, or meet together at any Florida County Tax Collector office with photo IDs and a signed HSMV 82050 Bill of Sale to execute an electronic transfer on the spot.',
      },
    },
    'boat-watercraft': {
      agency: 'Florida Highway Safety and Motor Vehicles (FLHSMV) & County Tax Collector',
      officialForm: 'Form HSMV 82050 (Vessel Bill of Sale) + Florida Vessel Title Assignment',
      titleThreshold: 'All motorized vessels and non-motorized vessels 16 feet or longer must be titled and registered in Florida. Non-motorized boats under 16 feet are exempt and transfer by Bill of Sale.',
      taxStructure: '6.0% Florida sales tax plus county surtax on the first $5,000 (Florida caps maximum state vessel sales tax at $18,000 on yachts). Itemize the boat hull separately from the trailer.',
      notaryDetail: 'Notary is not required on HSMV 82050 for Florida-titled boats; notarization is helpful if transferring an out-of-state non-titled vessel.',
      transferWindowDays: 30,
      tagAndTransportRule: 'Florida FL-registration numbers stay permanently assigned to the vessel hull; buyer transfers title and registration at the County Tax Collector within 30 days ($10 late transfer penalty).',
      inspectionOrSmogRule: 'Verify the 12-character HIN on the starboard transom matches the Florida vessel title; homemade or altered-HIN vessels require an FWC law-enforcement inspection.',
      lienAndVerificationNote: 'Check FLHSMV electronic vessel title records for bank liens before handing over funds, and list outboard motor serial numbers clearly in the Bill of Sale.',
      pitfallWarning: 'Florida taxes the boat hull and trailer separately and requires a certified weight slip for light boat trailers under 2,000 lbs—failing to split prices on HSMV 82050 delays registration.',
      extraFaq: {
        q: 'Are outboard motors titled separately from boat hulls in Florida?',
        a: 'No. Unlike Texas and Ohio, Florida titles the vessel hull only (for motorized boats and 16 ft+ non-motorized hulls). Still, listing the outboard motor brand, horsepower, and serial number on HSMV 82050 is critical for theft protection and insurance.',
      },
    },
    trailer: {
      agency: 'Florida Highway Safety and Motor Vehicles (FLHSMV) & County Tax Collector',
      officialForm: 'Form HSMV 82050 (Bill of Sale) + Certified Weight Slip (if <2,000 lbs)',
      titleThreshold: 'Florida titles trailers with a net (empty) weight of 2,000 lbs or more. Trailers under 2,000 lbs net weight are NOT titled and transfer solely via signed Bill of Sale plus prior registration.',
      taxStructure: '6.0% Florida sales tax plus 0.5% to 1.5% county surtax (on first $5,000); annual registration fees scale by empty trailer weight.',
      notaryDetail: 'Notary is not required on Florida HSMV 82050 for trailers.',
      transferWindowDays: 30,
      tagAndTransportRule: 'Seller removes the Florida trailer license plate at closing. Buyer registers the trailer at the County Tax Collector within 30 days.',
      inspectionOrSmogRule: 'Trailers with a gross weight of 3,000 lbs or more must be equipped with brakes acting on all wheels and a breakaway switch under Florida Statutes § 316.261.',
      lienAndVerificationNote: 'If a non-titled trailer (<2,000 lbs net weight) lacks a listed weight on the seller’s prior registration, the buyer must bring a certified scale weight slip to the Tax Collector.',
      pitfallWarning: 'Never buy a Florida utility or boat trailer under 2,000 lbs without the seller’s previous registration certificate and a Bill of Sale showing the exact empty weight and VIN/serial number.',
      extraFaq: {
        q: 'Does a light boat or utility trailer need a title in Florida?',
        a: 'Only if its net (empty) weight is 2,000 lbs or more. Trailers weighing under 2,000 lbs empty are non-titled in Florida and require a signed HSMV 82050 Bill of Sale, prior registration, and weight verification to register.',
      },
    },
  },
  OH: {
    'used-car': {
      agency: 'Ohio Bureau of Motor Vehicles (BMV) & County Clerk of Courts Title Office',
      officialForm: 'Notarized Ohio Certificate of Title Assignment + Vehicle Bill of Sale',
      titleThreshold: 'Every private-party car, truck, or SUV sold in Ohio requires a notarized Ohio Certificate of Title assignment executed in person before a Notary Public.',
      taxStructure: '5.75% Ohio state sales tax plus 0.75% to 2.25% county permissive tax (6.50% to 8.00% combined) based on the buyer’s home county.',
      notaryDetail: 'MANDATORY: Ohio Revised Code § 4505.06 requires the seller’s signature on the Certificate of Title to be notarized. Notarizing the Bill of Sale at the same bank counter locks in the purchase price and As-Is terms.',
      transferWindowDays: 30,
      tagAndTransportRule: 'Seller keeps Ohio license plates at closing. Buyer must title the vehicle at any Ohio County Clerk of Courts Title Office within 30 days ($5 late penalty on Day 31).',
      inspectionOrSmogRule: 'Ohio E-Check emissions testing is mandatory in 7 Northeast Ohio counties (Cuyahoga, Geauga, Lake, Lorain, Medina, Portage, and Summit) for eligible model years.',
      lienAndVerificationNote: 'Confirm the front of the Ohio title has no open lien, or require an official lender lien-release letter with clerk verification before closing.',
      pitfallWarning: 'Ohio County Clerks strictly void titles if the seller signed the back at home without a Notary Public present—forcing the seller to pay for a duplicate title.',
      extraFaq: {
        q: 'Can I sign the back of my Ohio car title before meeting the buyer at the notary?',
        a: 'No. Pre-signing an Ohio Certificate of Title outside the presence of a commissioned Notary Public invalidates the assignment. Both parties should meet at a bank or notary office to sign and notarize the title and Bill of Sale together.',
      },
    },
    'boat-watercraft': {
      agency: 'Ohio Dept. of Natural Resources (ODNR) & County Clerk of Courts Title Office',
      officialForm: 'Notarized Ohio Watercraft Title + Outboard Motor Title (≥10 HP) + Bill of Sale',
      titleThreshold: 'Ohio requires notarized titles for watercraft 14 feet or longer, any vessel with a permanently affixed motor of 10 HP or more, and outboard motors rated 10 HP or higher (titled separately!).',
      taxStructure: '5.75% Ohio state sales tax plus 0.75% to 2.25% county tax collected by the County Clerk of Courts on titled boats and outboard motors.',
      notaryDetail: 'MANDATORY: Seller’s signature on both the Ohio watercraft title and any ≥10 HP outboard motor title MUST be notarized before transfer.',
      transferWindowDays: 30,
      tagAndTransportRule: 'OH-registration numbers remain with the vessel hull. Buyer transfers the notarized titles at the County Clerk within 30 days, then updates registration through ODNR.',
      inspectionOrSmogRule: 'Verify the 12-character HIN on the hull and the serial tag on any ≥10 HP outboard motor match both Ohio titles; canoes, kayaks, and vessels under 14 ft with <10 HP motors are title-exempt.',
      lienAndVerificationNote: 'Check both the watercraft title and the separate ≥10 HP outboard motor title for active liens at the County Clerk Title Office.',
      pitfallWarning: 'Forgetting to obtain a separate notarized Ohio title for an outboard motor of 10 HP or greater blocks the buyer from legally registering the rig.',
      extraFaq: {
        q: 'Does Ohio require a separate title for an outboard boat motor?',
        a: 'Yes. Ohio requires a separate notarized Certificate of Title for any outboard motor rated at 10 horsepower (HP) or more, in addition to the title for any watercraft 14 feet or longer.',
      },
    },
    trailer: {
      agency: 'Ohio Bureau of Motor Vehicles (BMV) & County Clerk of Courts Title Office',
      officialForm: 'Bill of Sale + Certified Scale Weight Slip (<4,000 lbs) or Notarized Title (≥4,000 lbs)',
      titleThreshold: 'Ohio requires a notarized title ONLY for trailers with an unladen (empty) weight of 4,000 lbs or more. Commercial and utility trailers weighing under 4,000 lbs empty are non-titled.',
      taxStructure: '5.75% Ohio state tax plus county permissive tax applies to titled trailers; non-titled utility trailers under 4,000 lbs register at a Deputy Registrar using a Bill of Sale and certified weight slip.',
      notaryDetail: 'MANDATORY notarization on the title assignment for trailers weighing 4,000 lbs or more empty; optional (but recommended) on the Bill of Sale for lighter non-titled trailers.',
      transferWindowDays: 30,
      tagAndTransportRule: 'Seller removes the Ohio trailer plate. Buyer presents the signed Bill of Sale and certified public scale weight slip (if <4,000 lbs) at an Ohio BMV Deputy Registrar.',
      inspectionOrSmogRule: 'Trailers weighing 2,000 lbs or more empty (or carrying loads exceeding 2,000 lbs) require brakes under Ohio Revised Code § 4513.20.',
      lienAndVerificationNote: 'Because trailers under 4,000 lbs empty carry no Ohio title, verify the seller’s prior BMV registration card and frame VIN before paying.',
      pitfallWarning: 'Showing up to an Ohio BMV Deputy Registrar to register a non-titled utility trailer without a certified scale weight slip (or prior Ohio registration listing empty weight) causes an immediate turn-away.',
      extraFaq: {
        q: 'Do utility trailers under 4,000 lbs need a title in Ohio?',
        a: 'No. Non-commercial utility, cargo, and boat trailers with an empty weight under 4,000 lbs do not receive an Ohio title. They transfer with a signed Bill of Sale and a certified public scale weight slip (or prior registration) at any Ohio BMV office.',
      },
    },
  },
  GA: {
    'used-car': {
      agency: 'Georgia Department of Revenue — Motor Vehicle Division (County Tag Office)',
      officialForm: 'Form T-7 (Georgia Bill of Sale) + Signed Georgia Certificate of Title',
      titleThreshold: 'Motor vehicles model year 1986 and newer require a signed Georgia Certificate of Title. Vehicles 1985 and older are title-exempt and transfer via Form T-7 Bill of Sale plus prior registration.',
      taxStructure: '7.0% Title Ad Valorem Tax (TAVT) calculated on the Georgia DOR fair market value schedule (not the negotiated Bill of Sale price).',
      notaryDetail: 'Notary is not required on Georgia Form T-7 or standard Georgia title assignments.',
      transferWindowDays: 7,
      tagAndTransportRule: 'Seller MUST remove the Georgia license plate and cancel registration online via Georgia DRIVES. Buyer has a strict 7-business-day window to apply for title and tag at the County Tag Office.',
      inspectionOrSmogRule: 'Thirteen metro Atlanta counties (including Fulton, DeKalb, Cobb, Gwinnett, and Clayton) require a passing annual Georgia Clean Air Force emissions test for qualifying gas vehicles.',
      lienAndVerificationNote: 'Check the title front for liens; if a lien exists, obtain an original Form T-4 (Satisfaction of Security Interest or Lien) signed by the lender.',
      pitfallWarning: 'Georgia enforces one of the shortest private-sale deadlines in the country (7 business days) and assesses 7% TAVT on DOR book value regardless of a low Bill of Sale price.',
      extraFaq: {
        q: 'How many days do I have to register a privately bought used car in Georgia?',
        a: 'Georgia buyers have just 7 business days from the date of purchase to apply for title transfer and registration at their County Tag Office, and must carry the signed Form T-7 Bill of Sale and proof of insurance while driving during that window.',
      },
    },
    'boat-watercraft': {
      agency: 'Georgia Department of Natural Resources (GA DNR) Wildlife Resources Division',
      officialForm: 'Georgia DNR Vessel Bill of Sale + Signed Registration Card (Non-Title State)',
      titleThreshold: 'Georgia is a NON-TITLE state for boats and watercraft. GA DNR registers motorized vessels and sailboats 12 feet or longer, making a complete signed Bill of Sale the primary ownership document.',
      taxStructure: 'Casual private-party boat sales between Georgia individuals are generally exempt from Georgia sales tax (verify local rules); boat trailers are handled separately at the County Tag Office.',
      notaryDetail: 'Notary is not required for most registered Georgia boats, but notarizing the vessel Bill of Sale is strongly recommended (and required by GA DNR for certain homemade or missing-record transfers).',
      transferWindowDays: 15,
      tagAndTransportRule: 'Georgia GA-registration numbers remain with the vessel hull; buyer applies for registration transfer via GoOutdoorsGeorgia within 15 days of purchase.',
      inspectionOrSmogRule: 'Confirm the 12-character HIN stamped on the starboard transom matches the seller’s GA DNR registration card; missing HINs require a DNR Law Enforcement inspection.',
      lienAndVerificationNote: 'Because Georgia issues no boat titles, run a Georgia Superior Court Clerks UCC-1 lien search on the seller’s name for high-value boats before paying.',
      pitfallWarning: 'Never buy a boat in Georgia without a detailed Bill of Sale signed by the registered owner on file with GA DNR—without a title system, a missing signature stalls registration indefinitely.',
      extraFaq: {
        q: 'Does Georgia issue titles for boats or jet skis?',
        a: 'No. Georgia is a non-title state for watercraft. Ownership of a used boat or PWC transfers through a signed GA DNR Bill of Sale showing the 12-character HIN, GA registration number, hull length, and matching seller signature.',
      },
    },
    trailer: {
      agency: 'Georgia Department of Revenue (County Tag Office)',
      officialForm: 'Form T-7 (Bill of Sale) + Seller’s Prior Registration Receipt (Form T-22B if homemade)',
      titleThreshold: 'Georgia does NOT issue Certificates of Title for utility, cargo, or boat trailers regardless of weight. Every private trailer transfers via Form T-7 Bill of Sale plus prior registration receipt.',
      taxStructure: 'Non-titled utility and boat trailers are exempt from 7% TAVT; county tag offices collect annual tag/ad valorem fees and applicable sales tax if not a qualifying casual sale.',
      notaryDetail: 'Notary is not required on Georgia Form T-7 for utility trailers.',
      transferWindowDays: 7,
      tagAndTransportRule: 'Seller keeps the Georgia trailer plate. Buyer registers the trailer at the County Tag Office within 7 business days using Form T-7 and the seller’s previous registration.',
      inspectionOrSmogRule: 'Trailers with a gross weight of 3,000 lbs or more require operational brakes on all wheels under O.C.G.A. § 40-8-50; homemade trailers need a sheriff/police Form T-22B serial inspection.',
      lienAndVerificationNote: 'Verify the serial number on the trailer tongue against the seller’s prior Georgia registration receipt, because Georgia has no trailer title database.',
      pitfallWarning: 'Buying a used Georgia utility trailer without the seller’s prior registration receipt or Manufacturer Certificate of Origin (MCO) triggers a mandatory law-enforcement Form T-22B VIN inspection.',
      extraFaq: {
        q: 'Are utility or boat trailers titled in Georgia?',
        a: 'No. Georgia does not title utility, enclosed cargo, or boat trailers of any weight. To register a used trailer, bring a signed Form T-7 Bill of Sale and the seller’s prior registration receipt to your County Tag Office within 7 business days.',
      },
    },
  },
  NC: {
    'used-car': {
      agency: 'North Carolina Division of Motor Vehicles (NCDMV) & License Plate Agency',
      officialForm: 'Notarized NC Certificate of Title + Bill of Sale + Form MVR-180 (Odometer)',
      titleThreshold: 'Every street-legal car, truck, or SUV transferred in North Carolina requires a notarized seller signature on the NC Certificate of Title plus an odometer disclosure (MVR-180 if needed).',
      taxStructure: '3.0% Highway Use Tax (HUT) calculated on NCDMV’s official valuation schedule (capped at $250 only for certain out-of-state new-resident moves, not private purchases).',
      notaryDetail: 'TITLE NOTARY MANDATORY: North Carolina law requires the seller’s signature on the Certificate of Title to be notarized. Notarizing the Bill of Sale at the same time prevents price and condition disputes.',
      transferWindowDays: 28,
      tagAndTransportRule: 'Seller MUST remove and surrender the NC license plate to a License Plate Agency BEFORE canceling liability insurance, or face automatic $50–$150 lapse penalties.',
      inspectionOrSmogRule: 'North Carolina requires an annual safety inspection statewide (plus OBD emissions inspection in 19 counties including Mecklenburg, Wake, and Guilford) for registration renewal.',
      lienAndVerificationNote: 'If a lien is printed on the title, require a notarized Form MVR-8 (Lien Release) or signed bank release letter before releasing payment.',
      pitfallWarning: 'Never sign the back of a North Carolina car title at home—an un-notarized seller signature voids the transfer at the License Plate Agency.',
      extraFaq: {
        q: 'Does North Carolina require notarization on a used car sale?',
        a: 'Yes. While a standalone Bill of Sale does not strictly require a notary, North Carolina requires the seller’s signature on the back of the Certificate of Title to be witnessed and sealed by a Notary Public.',
      },
    },
    'boat-watercraft': {
      agency: 'North Carolina Wildlife Resources Commission (NCWRC)',
      officialForm: 'Form VL-1 (Vessel Registration & Title Application) + Notarized Boat Bill of Sale',
      titleThreshold: 'NCWRC requires registration for all motorized vessels and sailboats over 14 feet, and mandatory titling for motorized vessels 14 feet or longer, all PWCs (Jet Skis), and any boat with a lien.',
      taxStructure: '3.0% North Carolina Vessel Sales/Use Tax CAPPED at $1,500 maximum per boat—a major reason to itemize the boat separately from the boat trailer (taxed separately at 3% HUT by NCDMV).',
      notaryDetail: 'Notarized Bill of Sale is required by NCWRC when transferring non-titled vessels or when correcting an incomplete seller assignment on a vessel title.',
      transferWindowDays: 30,
      tagAndTransportRule: 'NC-registration numbers stay with the boat hull. Buyer submits Form VL-1, signed title (if titled), and Bill of Sale to NCWRC within 30 days.',
      inspectionOrSmogRule: 'Verify the 12-character HIN stamped on the transom matches the NCWRC registration card and title; non-titled vessels under 14 ft rely heavily on a notarized Bill of Sale.',
      lienAndVerificationNote: 'Check NCWRC title records for marine liens and itemize outboard motor serial numbers on the Bill of Sale.',
      pitfallWarning: 'North Carolina caps boat sales tax at $1,500—bundling the trailer into the boat price causes problems at both NCWRC and NCDMV License Plate Agencies.',
      extraFaq: {
        q: 'What is the maximum sales tax on a private boat sale in North Carolina?',
        a: 'North Carolina applies a 3% sales/use tax on boats capped at $1,500 maximum per vessel. Always list the boat hull and trailer prices separately because the boat trailer is titled and taxed through NCDMV, not NCWRC.',
      },
    },
    trailer: {
      agency: 'North Carolina Division of Motor Vehicles (NCDMV)',
      officialForm: 'Notarized NC Trailer Title Assignment + Bill of Sale + Form MVR-1',
      titleThreshold: 'North Carolina requires ALL highway utility, cargo, and boat trailers to be titled and registered regardless of weight—there is NO light-trailer title exemption in NC.',
      taxStructure: '3.0% Highway Use Tax (HUT) collected at the NCDMV License Plate Agency plus title ($56) and annual or permanent multi-year trailer plate fees.',
      notaryDetail: 'TITLE NOTARY MANDATORY: The seller’s signature on the North Carolina trailer Certificate of Title MUST be notarized before transfer.',
      transferWindowDays: 28,
      tagAndTransportRule: 'Seller removes the NC trailer plate and turns it in or transfers it. Buyer applies for title transfer within 28 days ($20 late penalty after Day 28).',
      inspectionOrSmogRule: 'Trailers with a gross weight of 4,000 lbs or more require independent brakes under N.C.G.S. § 20-124; homemade or untitled out-of-state trailers require an NCDMV License & Theft Bureau inspection (Form LT-260).',
      lienAndVerificationNote: 'Do not purchase a trailer in North Carolina on a Bill of Sale alone—without a notarized NC title (or valid out-of-state title/registration from a non-title state), registration requires a bonded title.',
      pitfallWarning: 'Buyers moving from Georgia or Florida often assume small trailers need no title in North Carolina—NCDMV rejects Bill-of-Sale-only NC trailer transfers and requires an indemnity bond.',
      extraFaq: {
        q: 'Can I register a small utility trailer in North Carolina with only a Bill of Sale?',
        a: 'Not if the trailer was last titled in North Carolina. NC titles all highway trailers regardless of weight and requires a notarized trailer title assignment; only trailers imported from a verified non-title state (like Georgia) may transfer with a Bill of Sale plus prior state registration.',
      },
    },
  },
  PA: {
    'used-car': {
      agency: 'Pennsylvania Department of Transportation (PennDOT) via Authorized Tag Agent',
      officialForm: 'Bill of Sale + Form MV-4ST (executed at PennDOT Notary / Tag Agent) + Form MV-3',
      titleThreshold: 'Every private-party car, truck, or SUV sold in Pennsylvania requires buyer and seller to execute the PA Certificate of Title together in front of a PennDOT Authorized Agent or Notary.',
      taxStructure: '6.0% Pennsylvania state sales tax (7.0% in Allegheny County, 8.0% in Philadelphia). If the sale price is >20% below fair market value, both parties must sign Form MV-3.',
      notaryDetail: 'TAG AGENT / NOTARY MANDATORY: Pennsylvania requires notarized verification of the seller’s signature on the PA title (and buyer’s signature on Form MV-4ST) at an Authorized PennDOT Tag Service.',
      transferWindowDays: 20,
      tagAndTransportRule: 'Seller keeps the Pennsylvania license plate. The PennDOT Tag Agent issues the buyer an immediate temporary tag and processes the title transfer on the spot.',
      inspectionOrSmogRule: 'Buyer must pass an annual Pennsylvania Safety Inspection (and OBD emissions test in 25 counties) within 10 days of registering the vehicle.',
      lienAndVerificationNote: 'Verify the front of the PA title shows no open lien or has an electronic/stamped satisfaction; PennDOT rejects any title with crossed-out or white-out entries.',
      pitfallWarning: 'Never pay cash and walk away with a seller-signed Pennsylvania title alone—both parties must appear together at a PennDOT Authorized Tag Agent to close legally.',
      extraFaq: {
        q: 'Why must buyer and seller meet at a PennDOT Tag Agent for a Pennsylvania car sale?',
        a: 'Pennsylvania requires notarization of the seller’s title assignment and immediate execution of Form MV-4ST through a PennDOT Authorized Agent. Meeting at a tag agency lets you verify IDs, transfer title, pay tax, and issue the buyer’s temp plate in one visit.',
      },
    },
    'boat-watercraft': {
      agency: 'Pennsylvania Fish and Boat Commission (PFBC)',
      officialForm: 'Form REV-336 (Application for PA Boat Registration/Title) + Boat Bill of Sale',
      titleThreshold: 'PFBC requires titling for all motorized boats 14 feet or longer (model year 1997 and newer), all PWCs, and any boat carrying a lien; all motorized boats must be registered.',
      taxStructure: '6.0% Pennsylvania sales tax (7.0% Allegheny County, 8.0% Philadelphia) collected on Form REV-336; boat trailers are titled and taxed separately through PennDOT.',
      notaryDetail: 'Notary is required on PFBC title assignments where specified on the reverse of the PA boat title and recommended on Bills of Sale for non-titled boats (pre-1997 or under 14 ft).',
      transferWindowDays: 15,
      tagAndTransportRule: 'PA-registration numbers stay with the boat hull. Buyer has 15 days to submit Form REV-336, signed title/Bill of Sale, and sales tax to PFBC or an Issuing Agent.',
      inspectionOrSmogRule: 'Verify the 12-character HIN on the starboard transom matches the PFBC registration card and title; non-motorized kayaks/canoes require a PFBC launch permit only if using state parks/access areas.',
      lienAndVerificationNote: 'Separate the boat hull value from the boat trailer value on the Bill of Sale because PFBC processes the boat while a PennDOT Tag Agent must title the trailer.',
      pitfallWarning: 'Pennsylvania boat dealers and private sellers sometimes forget that the boat goes to PFBC (REV-336) while the boat trailer must be notarized and transferred at a PennDOT Tag Agent.',
      extraFaq: {
        q: 'Which Pennsylvania agency handles a private boat and boat trailer sale?',
        a: 'Two different agencies handle the sale: the Pennsylvania Fish and Boat Commission (PFBC) processes the boat hull via Form REV-336, while PennDOT (via an Authorized Tag Agent) titles and registers the boat trailer separately.',
      },
    },
    trailer: {
      agency: 'Pennsylvania Department of Transportation (PennDOT) via Authorized Tag Agent',
      officialForm: 'Notarized PA Trailer Title + Form MV-4ST + Trailer Bill of Sale',
      titleThreshold: 'ALL trailers operated on Pennsylvania public roads must be titled and registered through PennDOT regardless of empty weight or GVWR—no light-trailer exemption exists.',
      taxStructure: '6.0% PA state sales tax (7.0% Allegheny County, 8.0% Philadelphia) collected by the PennDOT Tag Agent at closing.',
      notaryDetail: 'TAG AGENT / NOTARY MANDATORY: Buyer and seller must sign the Pennsylvania trailer Certificate of Title before a PennDOT Authorized Tag Agent / Notary.',
      transferWindowDays: 20,
      tagAndTransportRule: 'Seller removes the Pennsylvania trailer plate. The Tag Agent issues a new metal or temporary trailer plate at closing.',
      inspectionOrSmogRule: 'Trailers with a registered gross weight over 3,000 lbs require independent brakes on all wheels AND an annual Pennsylvania Safety Inspection sticker.',
      lienAndVerificationNote: 'Inspect the 17-digit VIN stamped on the trailer tongue frame and verify it matches the PA title; specially constructed/homemade trailers require Form MV-426B enhanced inspection.',
      pitfallWarning: 'Buying a utility trailer in Pennsylvania with only a handwritten Bill of Sale and no PA title leaves the trailer unregistrable without an expensive court-order title process.',
      extraFaq: {
        q: 'Do utility trailers require a PennDOT inspection and brakes in Pennsylvania?',
        a: 'Yes, if the trailer’s registered gross weight exceeds 3,000 lbs. All PA highway trailers of any weight must be titled and registered at a PennDOT Authorized Tag Agent, and those over 3,000 lbs GVWR need working brakes and annual safety inspection.',
      },
    },
  },
  IL: {
    'used-car': {
      agency: 'Illinois Secretary of State (ILSOS) — Vehicle Services Department',
      officialForm: 'Bill of Sale + Form VSD 703 (Seller’s Report of Sale) + Form RUT-50',
      titleThreshold: 'All cars, trucks, and SUVs sold privately in Illinois require a signed Illinois Certificate of Title, a signed Bill of Sale, and Illinois Form RUT-50 (Private Party Vehicle Use Tax Return).',
      taxStructure: 'Flat RUT-50 Private Party Vehicle Use Tax ($25 to $390 by model age for vehicles under $15,000; $750 to $1,500+ tiered flat tax for vehicles $15,000 and above) plus Cook/Metro county add-on.',
      notaryDetail: 'Notary is not required on an Illinois vehicle Bill of Sale or title assignment.',
      transferWindowDays: 20,
      tagAndTransportRule: 'Seller MUST remove Illinois license plates at closing and mail Form VSD 703 (Seller’s Report of Sale) to ILSOS. Buyer has 20 days to title and pay RUT-50 tax.',
      inspectionOrSmogRule: 'Illinois requires biennial OBD emissions testing in the Chicago metro area (Cook, DuPage, Lake, and parts of Kane, Kendall, McHenry, Will) and Metro-East St. Louis (Madison, Monroe, St. Clair).',
      lienAndVerificationNote: 'Require an original stamped Lien Release from the lender if any lienholder appears on the front of the Illinois title.',
      pitfallWarning: 'Skipping Form VSD 703 (detached from the Illinois title or mailed separately) leaves the seller receiving Chicago red-light camera and I-PASS tollway violation notices.',
      extraFaq: {
        q: 'How is Illinois RUT-50 private-party car tax calculated?',
        a: 'Unlike percentage-tax states, Illinois Form RUT-50 charges a flat dollar tax based on vehicle model age when the purchase price is under $15,000 (ranging from $25 for 11+ year old cars up to $390 for 1-year-old cars), and a flat price bracket starting at $750 for vehicles priced at $15,000 or more.',
      },
    },
    'boat-watercraft': {
      agency: 'Illinois Department of Natural Resources (IDNR) — Watercraft Registration',
      officialForm: 'Form IL 422-0321 (Watercraft Application) + Boat Bill of Sale + Form RUT-75',
      titleThreshold: 'All motorized watercraft and sailboats longer than 12 feet must be titled and registered with IDNR. Non-powered canoes and kayaks no longer require an IDNR water usage stamp.',
      taxStructure: 'Illinois Form RUT-75 (Aircraft/Watercraft Use Tax Return) imposes 6.25% state use tax plus applicable local county/municipal tax on private watercraft purchases.',
      notaryDetail: 'Notary is not required on an Illinois boat Bill of Sale or IDNR title transfer.',
      transferWindowDays: 20,
      tagAndTransportRule: 'Illinois IL-registration numbers stay with the boat hull. Buyer mails or submits Form IL 422-0321, signed IDNR title, Bill of Sale, and RUT-75 tax return within 15–20 days.',
      inspectionOrSmogRule: 'Verify the 12-character HIN stamped on the starboard transom matches the IDNR Certificate of Title; list outboard motor serial numbers and trailer VIN separately.',
      lienAndVerificationNote: 'IDNR titles the vessel hull while ILSOS titles the boat trailer—separate the purchase price of each item on the Bill of Sale so RUT-75 and RUT-50 taxes calculate accurately.',
      pitfallWarning: 'Using a single combined price for a boat and trailer in Illinois causes tax mismatches between IDNR (Form RUT-75 at 6.25%+) and ILSOS (Form RUT-50 flat trailer tax).',
      extraFaq: {
        q: 'What tax form applies to a private boat sale in Illinois?',
        a: 'Private watercraft sales in Illinois use Form RUT-75 (Watercraft Use Tax Return, 6.25% state plus local rate) filed alongside IDNR Form IL 422-0321, whereas the boat trailer is titled separately with ILSOS using Form RUT-50.',
      },
    },
    trailer: {
      agency: 'Illinois Secretary of State (ILSOS)',
      officialForm: 'Signed Illinois Trailer Title + Bill of Sale + Form VSD 190 & RUT-50',
      titleThreshold: 'Illinois requires ALL utility, enclosed cargo, and boat trailers towed on public roadways to be titled and registered with ILSOS regardless of weight.',
      taxStructure: 'Private-party trailer sales in Illinois use Form RUT-50 flat tax tiers (or $25 flat for older/exempt trailer tiers) plus weight-class plate fees (TA ≤3,000 lbs, TB 3,001–5,000 lbs, TC 5,001–8,000 lbs).',
      notaryDetail: 'Notary is not required on an Illinois trailer Bill of Sale or title assignment.',
      transferWindowDays: 20,
      tagAndTransportRule: 'Seller removes the Illinois trailer plate (TA/TB/TC). Buyer completes title transfer via Form VSD 190 within 20 days and may purchase a temporary registration permit to tow home.',
      inspectionOrSmogRule: 'Trailers over 3,000 lbs gross weight require independent brakes on all wheels and breakaway switches under 625 ILCS 5/12-301; trailers over 5,000 lbs require semiannual safety testing if used commercially.',
      lienAndVerificationNote: 'Check the tongue VIN plate against the Illinois trailer title; homemade trailers require an ILSOS Secretary of State Police inspection before titling.',
      pitfallWarning: 'Buying a utility trailer in Illinois without a signed Certificate of Title—even a small 4×8 single-axle trailer—prevents legal plate issuance without a surety bond.',
      extraFaq: {
        q: 'Which Illinois license plate class do I need for a utility or boat trailer?',
        a: 'Illinois issues trailer plates by Gross Vehicle Weight Rating (GVWR): Class TA covers trailers up to 3,000 lbs, Class TB covers 3,001 to 5,000 lbs, and Class TC covers 5,001 to 8,000 lbs. Recording exact GVWR on your Bill of Sale ensures the right plate class.',
      },
    },
  },
  VA: {
    'used-car': {
      agency: 'Virginia Department of Motor Vehicles (Virginia DMV)',
      officialForm: 'Bill of Sale + Virginia Title Assignment + Form SUT-1 (Price Certification)',
      titleThreshold: 'Every private-party car, truck, or SUV sold in Virginia requires a signed Virginia Certificate of Title plus a Bill of Sale (and Form SUT-1 if 5 model years old or newer and sold below NADA trade-in value).',
      taxStructure: '4.15% Motor Vehicle Sales and Use Tax ($75 minimum) based on purchase price (or NADA trade-in value for vehicles ≤5 years old without a valid Form SUT-1).',
      notaryDetail: 'Notary is not required on a Virginia vehicle Bill of Sale, title assignment, or Form SUT-1.',
      transferWindowDays: 30,
      tagAndTransportRule: 'Seller MUST remove Virginia license plates and report the vehicle sold online via Virginia DMV BEFORE canceling auto insurance to avoid uninsured motorist penalties.',
      inspectionOrSmogRule: 'Virginia requires an annual State Safety Inspection statewide, plus biennial emissions inspections in Northern Virginia counties and cities (Arlington, Fairfax, Loudoun, Prince William, Stafford, Alexandria, etc.).',
      lienAndVerificationNote: 'Ensure any recorded lien on the Virginia title is released in the lien section or accompanied by an official lender satisfaction letter.',
      pitfallWarning: 'Dropping Virginia liability coverage even one day before notifying Virginia DMV online that the car was sold can trigger a $600 uninsured motorist noncompliance fee and license suspension.',
      extraFaq: {
        q: 'When is Virginia Form SUT-1 required alongside a used car Bill of Sale?',
        a: 'Virginia DMV requires Form SUT-1 (Vehicle Price Certification) signed by both buyer and seller whenever a vehicle is 5 model years old or newer and the actual purchase price is lower than NADA clean trade-in book value.',
      },
    },
    'boat-watercraft': {
      agency: 'Virginia Department of Wildlife Resources (VA DWR)',
      officialForm: 'Form BRT-001 (Watercraft Application) + Boat Bill of Sale + Signed DWR Title',
      titleThreshold: 'VA DWR requires titling and registration for all motorized watercraft and sailboats 18 feet or longer with a motor (or sailboats over 18 ft). Non-motorized kayaks/canoes are exempt.',
      taxStructure: '2.0% Virginia Watercraft Sales and Use Tax CAPPED at $2,000 maximum per vessel—less than half the 4.15% DMV rate applied to trailers and cars.',
      notaryDetail: 'Notary is not required on Virginia DWR boat Bills of Sale or vessel titles.',
      transferWindowDays: 30,
      tagAndTransportRule: 'Virginia VA-registration numbers stay with the vessel hull. Buyer submits Form BRT-001, signed DWR title, Bill of Sale, and 2% watercraft tax within 30 days.',
      inspectionOrSmogRule: 'Verify the 12-character HIN stamped on the transom matches the VA DWR title and registration card; list outboard motor serial numbers clearly.',
      lienAndVerificationNote: 'Always itemize the boat hull price separately from the boat trailer price because DWR taxes the boat at 2% ($2,000 cap) while Virginia DMV taxes the trailer at 4.15% ($75 minimum).',
      pitfallWarning: 'Combining a $25,000 boat and $3,000 trailer into a single $28,000 figure on one Bill of Sale risks overpaying Virginia DMV 4.15% tax on value that qualifies for DWR’s 2% capped watercraft tax.',
      extraFaq: {
        q: 'What is the Virginia boat sales tax rate compared to a boat trailer?',
        a: 'Virginia charges a 2.0% Watercraft Sales and Use Tax capped at $2,000 maximum through VA DWR for the boat itself, whereas the boat trailer is titled separately at Virginia DMV and taxed at 4.15% ($75 minimum).',
      },
    },
    trailer: {
      agency: 'Virginia Department of Motor Vehicles (Virginia DMV)',
      officialForm: 'Signed Virginia Trailer Title + Trailer Bill of Sale + Form VSA 17A',
      titleThreshold: 'All utility, enclosed cargo, and boat trailers towed on Virginia highways must be titled and registered with Virginia DMV regardless of weight.',
      taxStructure: '4.15% Motor Vehicle Sales and Use Tax ($75 minimum) plus $15 title fee; optional permanent trailer license plate available for non-commercial trailers under 4,000 lbs.',
      notaryDetail: 'Notary is not required on a Virginia trailer Bill of Sale or title assignment.',
      transferWindowDays: 30,
      tagAndTransportRule: 'Seller removes Virginia trailer plates (standard or permanent) and deactivates registration online. Buyer titles and registers within 30 days.',
      inspectionOrSmogRule: 'Trailers with an actual gross weight of 3,000 lbs or more require operational brakes AND an annual Virginia State Safety Inspection under Va. Code § 46.2-1157.',
      lienAndVerificationNote: 'Inspect the 17-digit VIN on the trailer frame tongue and match it to the Virginia title; homemade trailers require a DMV VIN assignment and inspection.',
      pitfallWarning: 'Trailers rated at 3,000 lbs or more gross weight in Virginia cannot legally pass inspection or tow on highways without working electric or surge brakes.',
      extraFaq: {
        q: 'Can I get a permanent license plate for a utility trailer in Virginia?',
        a: 'Yes. Virginia DMV offers a one-time permanent trailer license plate for non-commercial utility and boat trailers with a gross weight of 4,000 lbs or less, eliminating annual plate renewals after you pay the initial title and 4.15% ($75 min) tax.',
      },
    },
  },
  AZ: {
    'used-car': {
      agency: 'Arizona Department of Transportation — Motor Vehicle Division (ADOT MVD)',
      officialForm: 'Form 48-2004 (Arizona Bill of Sale) + Signed Arizona Title + ADOT Sold Notice',
      titleThreshold: 'Every private-party car, truck, or SUV sold in Arizona requires a signed Arizona Certificate of Title (paper or eTitle transfer via AZ MVD Now) plus Form 48-2004 Bill of Sale.',
      taxStructure: '0% state and local sales tax (Transaction Privilege Tax exempt!) on bona fide private-party casual vehicle sales in Arizona—only title ($4) and registration/VLT fees apply.',
      notaryDetail: 'Notary is no longer required on Arizona titles or Form 48-2004 following Arizona’s 2019 eTitle modernization, though optional notarization still helps prevent disputes.',
      transferWindowDays: 15,
      tagAndTransportRule: 'Seller MUST remove Arizona license plates (and may request a plate credit refund online) and file an ADOT Sold Notice via AZ MVD Now within 10 days. Buyer has 15 days to title.',
      inspectionOrSmogRule: 'Emissions testing is required for registration in the Phoenix metro area (Maricopa County / Area A) and Tucson metro area (Pima County / Area B) for vehicles over 5 model years old.',
      lienAndVerificationNote: 'Check electronic title and lien status via AZ MVD Now before handing over funds; if the seller has an electronic title, both parties can complete the eTitle transfer online in minutes.',
      pitfallWarning: 'Arizona buyers face late title penalties starting on Day 16 ($8 first month, +$4/month up to $16), and sellers who skip the online Sold Notice remain tied to red-light and impound bills.',
      extraFaq: {
        q: 'Do private-party used car buyers pay sales tax in Arizona?',
        a: 'No. Arizona completely exempts private-party casual vehicle sales from state and city Transaction Privilege Tax (0% sales tax). Buyers pay only the $4 title fee, registration fees, and annual Vehicle License Tax (VLT) at ADOT MVD.',
      },
    },
    'boat-watercraft': {
      agency: 'Arizona Game and Fish Department (AZGFD) — Watercraft Registration',
      officialForm: 'Form 1532 (Watercraft Registration Application) + Signed Boat Bill of Sale',
      titleThreshold: 'Arizona is a NON-TITLE state for boats and watercraft. AZGFD registers all motorized watercraft on Arizona waters without issuing paper boat titles, making a signed Bill of Sale essential.',
      taxStructure: '0% Arizona state sales tax on private-party casual boat sales; buyer pays AZGFD registration transfer fee based on boat length (ft) plus any out-of-state AIS fee if applicable.',
      notaryDetail: 'Notary is not strictly required on an Arizona boat Bill of Sale, but notarizing the seller’s signature is recommended when no prior AZ registration card is available.',
      transferWindowDays: 15,
      tagAndTransportRule: 'Arizona AZ-registration numbers stay permanently assigned to the boat hull. Buyer has 15 days to submit Form 1532 and the signed Bill of Sale to AZGFD.',
      inspectionOrSmogRule: 'Confirm the 12-character HIN stamped on the transom matches the seller’s AZGFD registration card; boats entering from mussel-infested waters must follow Arizona Aquatic Invasive Species (AIS) clean-drain-dry protocols.',
      lienAndVerificationNote: 'Because Arizona does not title boats, run an Arizona Secretary of State UCC-1 lien search on the seller before buying a high-value wakeboat or cruiser, and title the boat trailer separately at ADOT MVD.',
      pitfallWarning: 'Do not confuse boat registration with trailer titling in Arizona: AZGFD handles the non-titled boat via Bill of Sale, while ADOT MVD requires a signed Arizona Certificate of Title for the boat trailer.',
      extraFaq: {
        q: 'Does Arizona issue a Certificate of Title for boats?',
        a: 'No. Arizona Game and Fish Department (AZGFD) registers motorized boats and PWCs but does not issue vessel titles. A signed Boat Bill of Sale with the 12-character HIN, AZ number, and hull length is mandatory legal proof of ownership.',
      },
    },
    trailer: {
      agency: 'Arizona Department of Transportation — Motor Vehicle Division (ADOT MVD)',
      officialForm: 'Form 48-2004 (Bill of Sale) + Signed Arizona Trailer Title',
      titleThreshold: 'ALL utility, cargo, and boat trailers towed on Arizona public roads must be titled and registered through ADOT MVD regardless of weight.',
      taxStructure: '0% state sales tax on private-party casual trailer sales in Arizona; trailers 10,000 lbs GVWR or less qualify for a permanent Arizona trailer license plate.',
      notaryDetail: 'Notary is not required on Arizona trailer titles or Form 48-2004.',
      transferWindowDays: 15,
      tagAndTransportRule: 'Seller removes the trailer plate (or applies for credit) and files an ADOT Sold Notice within 10 days. Buyer titles and registers the trailer within 15 days at MVD or an Authorized Third Party.',
      inspectionOrSmogRule: 'Trailers with a gross weight of 3,000 lbs or more require brakes acting on all wheels and a breakaway switch under A.R.S. § 28-952; homemade trailers require a Level I MVD VIN inspection.',
      lienAndVerificationNote: 'Verify the 17-digit VIN stamped on the trailer frame matches the Arizona title or eTitle record in AZ MVD Now before paying.',
      pitfallWarning: 'Although Arizona boats have no titles, Arizona boat trailers ALWAYS require a Certificate of Title—buying a boat-and-trailer package without the trailer title stalls MVD registration.',
      extraFaq: {
        q: 'Does Arizona charge sales tax on a private-party utility or boat trailer sale?',
        a: 'No. Private-party casual sales of utility, cargo, and boat trailers in Arizona are exempt from sales tax (0%). Buyers pay only the ADOT MVD title fee and registration/permanent trailer plate fees within 15 days.',
      },
    },
  },
};

function buildAsIsClause(state: StateRule, asset: AssetDefinition, spec: StateAssetSpecifics): string {
  const itemPhrase =
    asset.key === 'used-car'
      ? 'motor vehicle (17-digit VIN: [INSERT VIN], Odometer: [INSERT MILES])'
      : asset.key === 'boat-watercraft'
        ? 'vessel (12-char HIN: [INSERT HIN]), outboard motor (S/N: [INSERT MOTOR S/N]), and itemized marine equipment'
        : 'trailer (VIN/Serial #: [INSERT TRAILER VIN], GVWR: [INSERT LBS] lbs)';

  return `AS-IS CONDITION & RELEASE OF LIABILITY (${state.name.toUpperCase()}):
Seller hereby sells, transfers, and conveys all right, title, and interest in the above-described ${itemPhrase} to Buyer for the agreed purchase price of $[AMOUNT] ([WRITTEN DOLLAR AMOUNT]), receipt of which in cleared funds is acknowledged. Seller warrants lawful ownership and that the property is free of all undisclosed liens or encumbrances.

THE PROPERTY IS SOLD STRICTLY "AS-IS, WHERE-IS" WITH ALL FAULTS. SELLER MAKES NO EXPRESS OR IMPLIED WARRANTIES OF MERCHANTABILITY OR FITNESS FOR A PARTICULAR PURPOSE, EXCEPT AS EXPRESSLY REQUIRED BY ${state.name.toUpperCase()} STATUTE. Buyer acknowledges completing or waiving inspection prior to delivery. Effective upon the date and time of handover below, Buyer assumes sole risk of loss, insurance, towing, registration, and statutory compliance with ${spec.agency} within ${spec.transferWindowDays} days.`;
}

function buildChecklist(state: StateRule, asset: AssetDefinition, spec: StateAssetSpecifics): string[] {
  if (asset.key === 'used-car') {
    return [
      `Match the 17-digit VIN across the windshield plate, driver door sticker, and ${state.name} Certificate of Title, then verify Position 9 using our offline ISO-3779 VIN Validator.`,
      `Confirm odometer disclosure compliance under 49 CFR § 580.17 (mandatory for Model Year 2011+ vehicles under 16,000 lbs GVWR; Model Year 2010 and older are exempt).`,
      `Verify closing-day requirements for ${state.name}: ${spec.inspectionOrSmogRule}`,
      `Follow ${state.name} notarization rules before signing: ${spec.notaryDetail}`,
      `Print matching Buyer Copy and Seller Copy PDFs, verify cleared funds at a bank branch, and complete ${state.sellerNoticeForm} (${state.plateRule === 'vehicle' ? 'standard plates stay with the vehicle' : 'seller removes license plates before canceling insurance'}).`,
    ];
  }
  if (asset.key === 'boat-watercraft') {
    return [
      `Inspect the 12-character Hull Identification Number (HIN) stamped on the starboard transom and verify it matches the registration card and vessel title (if titled).`,
      `Record outboard motor brand, horsepower (HP), serial number, and engine hours separately from the hull, and document any included boat trailer with its own VIN and price allocation.`,
      `Confirm ${state.name} marine titling & agency routing with ${spec.agency} (${spec.officialForm}) before releasing funds.`,
      `Check for undisclosed marine or UCC-1 liens: ${spec.lienAndVerificationNote}`,
      `Execute Dual-Copy Buyer + Seller PDFs (${spec.notaryDetail}) so the buyer can transfer registration within ${spec.transferWindowDays} days and calculate taxes accurately (${spec.taxStructure}).`,
    ];
  }
  return [
    `Inspect the 17-digit VIN or manufacturer serial tag on the trailer tongue frame and confirm it matches the title, MCO, or prior registration receipt.`,
    `Document exact Gross Vehicle Weight Rating (GVWR), empty/unladen weight (lbs), deck length (ft), and single vs tandem axle count to satisfy ${state.name} weight rules.`,
    `Verify whether this trailer crosses ${state.name}’s titling threshold: ${spec.titleThreshold}`,
    `Check towing safety before driving off: verify hitch coupler lock, crossed safety chains, working brake/turn lights, and statutory brake rules (${spec.inspectionOrSmogRule}).`,
    `Sign matching Buyer and Seller PDFs (${spec.notaryDetail}), follow ${state.name} plate rules (${spec.tagAndTransportRule}), and transfer paperwork within ${spec.transferWindowDays} days.`,
  ];
}

function buildFaqs(state: StateRule, asset: AssetDefinition, spec: StateAssetSpecifics): { q: string; a: string }[] {
  const noun = asset.titleNoun.toLowerCase();
  return [
    {
      q: `Does a ${state.name} ${noun} Bill of Sale need to be notarized in 2026?`,
      a: spec.notaryDetail,
    },
    {
      q: `What agency and form handle a private ${state.name} ${noun} sale?`,
      a: `Private ${noun} transfers in ${state.name} are processed through ${spec.agency} using ${spec.officialForm}. Buyers must complete transfer paperwork within ${spec.transferWindowDays} days of the sale date.`,
    },
    {
      q: `How much tax applies to a private ${state.name} ${noun} purchase?`,
      a: spec.taxStructure,
    },
    spec.extraFaq,
  ];
}

function buildSeoTitle(state: StateRule, asset: AssetDefinition): string {
  // Always <= 65 chars (max: "North Carolina Used Car Bill of Sale (2026) | ClearBillOfSale" = 61 chars)
  return `${state.name} ${asset.titleNoun} Bill of Sale (2026) | ClearBillOfSale`;
}

function buildSeoDescription(state: StateRule, asset: AssetDefinition, spec: StateAssetSpecifics): string {
  const raw =
    asset.key === 'used-car'
      ? `2026 ${state.name} Used Car Bill of Sale PDF (${state.code}): ${spec.transferWindowDays}-day transfer rule, 49 CFR 580 odometer, notary check & As-Is clause.`
      : asset.key === 'boat-watercraft'
        ? `2026 ${state.name} Boat & Watercraft Bill of Sale PDF: 12-char HIN, outboard motor S/N, ${spec.transferWindowDays}-day agency transfer, tax cap & As-Is clause.`
        : `2026 ${state.name} Trailer Bill of Sale PDF: VIN, GVWR weight title rules, ${spec.transferWindowDays}-day transfer window, brake checks & As-Is release.`;
  // Guarantee <= 158 chars
  return raw.length <= 158 ? raw : raw.slice(0, 155).replace(/\s+\S*$/, '') + '...';
}

export const STATE_ASSET_COMBOS: StateAssetCombo[] = TOP_10_STATES.flatMap(({ code, slugShort }) => {
  const state = STATE_BY_CODE[code];
  if (!state) return [];
  const assetKeys: AssetKey[] = ['used-car', 'boat-watercraft', 'trailer'];
  return assetKeys.map((assetKey) => {
    const asset = ASSET_DEFINITIONS[assetKey];
    const specifics = SPECIFICS_MAP[code][assetKey];
    return {
      slug: `${slugShort}-${assetKey}-bill-of-sale`,
      stateSlugShort: slugShort,
      stateCode: code,
      state,
      assetKey,
      asset,
      specifics,
      seoTitle: buildSeoTitle(state, asset),
      seoDescription: buildSeoDescription(state, asset, specifics),
      asIsClause: buildAsIsClause(state, asset, specifics),
      checklist: buildChecklist(state, asset, specifics),
      faqs: buildFaqs(state, asset, specifics),
    };
  });
});

export const STATE_ASSET_BY_SLUG: Record<string, StateAssetCombo> = Object.fromEntries(
  STATE_ASSET_COMBOS.map((c) => [c.slug, c])
);
