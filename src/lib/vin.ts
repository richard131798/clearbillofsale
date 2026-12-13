export interface VinDecodeResult {
  raw: string;
  cleaned: string;
  isLengthValid: boolean;
  hasForbiddenChars: boolean;
  checkDigitValid: boolean;
  expectedCheckDigit: string;
  actualCheckDigit: string;
  modelYear: number | null;
  country: string;
  manufacturer: string;
  odometerMandatory: boolean | null;
  odometerExplanation: string;
  summary: string;
}

const TRANSLITERATE: Record<string, number> = {
  A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8,
  J: 1, K: 2, L: 3, M: 4, N: 5, P: 7, R: 9,
  S: 2, T: 3, U: 4, V: 5, W: 6, X: 7, Y: 8, Z: 9,
  '0': 0, '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9,
};

const WEIGHTS = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2];

// Position 10 model year codes (ISO 3779 30-year cycle: 1980–2009 vs 2010–2039)
const YEAR_BASE: Record<string, number> = {
  A: 1980, B: 1981, C: 1982, D: 1983, E: 1984, F: 1985, G: 1986, H: 1987,
  J: 1988, K: 1989, L: 1990, M: 1991, N: 1992, P: 1993, R: 1994, S: 1995,
  T: 1996, V: 1997, W: 1998, X: 1999, Y: 2000,
  '1': 2001, '2': 2002, '3': 2003, '4': 2004, '5': 2005, '6': 2006, '7': 2007, '8': 2008, '9': 2009,
};

const WMI_MAP: Record<string, string> = {
  '1FA': 'Ford Motor Co. (USA)', '1FB': 'Ford Motor Co. (USA)', '1FC': 'Ford Motor Co. (USA)',
  '1FD': 'Ford Motor Co. (USA)', '1FM': 'Ford SUV / MPV (USA)', '1FT': 'Ford Truck (USA)',
  '1G1': 'Chevrolet Passenger (USA)', '1G2': 'Pontiac (USA)', '1G3': 'Oldsmobile (USA)',
  '1G4': 'Buick (USA)', '1G6': 'Cadillac (USA)', '1GC': 'Chevrolet Truck (USA)',
  '1GK': 'GMC SUV (USA)', '1GN': 'Chevrolet SUV (USA)', '1GT': 'GMC Truck (USA)',
  '1GY': 'Cadillac SUV (USA)', '1HD': 'Harley-Davidson (USA)', '1HG': 'Honda (USA)',
  '1J4': 'Jeep (USA)', '1C3': 'Chrysler (USA)', '1C4': 'Chrysler / Jeep (USA)',
  '1C6': 'Ram Truck (USA)', '1D4': 'Dodge (USA)', '1D7': 'Dodge Ram (USA)',
  '1N4': 'Nissan (USA)', '1N6': 'Nissan Truck (USA)', '1NX': 'Toyota / NUMMI (USA)',
  '1VW': 'Volkswagen (USA)', '1YV': 'Mazda (USA)', '19U': 'Acura (USA)', '19X': 'Honda (USA)',
  '2C3': 'Chrysler (Canada)', '2C4': 'Chrysler MPV (Canada)', '2FA': 'Ford (Canada)',
  '2FM': 'Ford SUV (Canada)', '2G1': 'Chevrolet (Canada)', '2G4': 'Buick (Canada)',
  '2HG': 'Honda (Canada)', '2HK': 'Honda SUV (Canada)', '2T1': 'Toyota (Canada)',
  '2T2': 'Lexus (Canada)', '2T3': 'Toyota RAV4 (Canada)',
  '3C4': 'Chrysler / Jeep (Mexico)', '3C6': 'Ram Truck (Mexico)', '3FA': 'Ford (Mexico)',
  '3G1': 'Chevrolet (Mexico)', '3GC': 'Chevrolet Truck (Mexico)', '3GT': 'GMC Truck (Mexico)',
  '3HG': 'Honda (Mexico)', '3MZ': 'Mazda (Mexico)', '3N1': 'Nissan (Mexico)',
  '3NS': 'Polaris Industries (Mexico)', '3TM': 'Toyota Tacoma (Mexico)', '3VW': 'Volkswagen (Mexico)',
  '4F2': 'Mazda (USA)', '4JG': 'Mercedes-Benz SUV (USA)', '4M2': 'Mercury (USA)',
  '4S3': 'Subaru (USA)', '4S4': 'Subaru Outback/Ascent (USA)', '4T1': 'Toyota Camry (USA)',
  '4T3': 'Toyota Sienna/Venza (USA)', '4US': 'BMW (USA)', '4XA': 'Polaris Industries (USA)',
  '5FN': 'Honda Odyssey/Pilot (USA)', '5J6': 'Honda CR-V (USA)', '5LM': 'Lincoln (USA)',
  '5N1': 'Nissan SUV (USA)', '5NP': 'Hyundai (USA)', '5TD': 'Toyota Sienna/Highlander (USA)',
  '5TF': 'Toyota Tundra (USA)', '5UX': 'BMW SUV (USA)', '5XY': 'Kia (USA)',
  '5YJ': 'Tesla (USA)', '7SA': 'Tesla Model X/Y (USA)', '7PD': 'Rivian (USA)',
  'JA3': 'Mitsubishi (Japan)', 'JA4': 'Mitsubishi SUV (Japan)', 'JF1': 'Subaru (Japan)',
  'JF2': 'Subaru SUV (Japan)', 'JH4': 'Acura (Japan)', 'JHM': 'Honda (Japan)',
  'JM1': 'Mazda (Japan)', 'JM3': 'Mazda SUV (Japan)', 'JN1': 'Nissan (Japan)',
  'JN8': 'Nissan / Infiniti SUV (Japan)', 'JS1': 'Suzuki Motorcycle (Japan)',
  'JT2': 'Toyota (Japan)', 'JTD': 'Toyota Prius/Corolla (Japan)', 'JTE': 'Toyota 4Runner/SUV (Japan)',
  'JTH': 'Lexus (Japan)', 'JTM': 'Toyota RAV4 (Japan)', 'JYA': 'Yamaha Motor (Japan)',
  'JKB': 'Kawasaki Motorcycle (Japan)',
  'KL1': 'GM Korea / Chevrolet', 'KM8': 'Hyundai SUV (South Korea)', 'KMH': 'Hyundai (South Korea)',
  'KNA': 'Kia (South Korea)', 'KND': 'Kia SUV (South Korea)',
  'SAL': 'Land Rover (UK)', 'SAJ': 'Jaguar (UK)', 'SCC': 'Lotus (UK)',
  'TRU': 'Audi (Hungary)', 'VF1': 'Renault (France)', 'WAU': 'Audi (Germany)',
  'WA1': 'Audi SUV (Germany)', 'WBA': 'BMW (Germany)', 'WBS': 'BMW M (Germany)',
  'WDB': 'Mercedes-Benz (Germany)', 'WDD': 'Mercedes-Benz (Germany)', 'W1K': 'Mercedes-Benz (Germany)',
  'WP0': 'Porsche (Germany)', 'WP1': 'Porsche SUV (Germany)', 'WVW': 'Volkswagen (Germany)',
  'YV1': 'Volvo (Sweden)', 'YV4': 'Volvo SUV (Sweden)', 'ZFF': 'Ferrari (Italy)',
  '16V': 'Big Tex Trailers (USA)', '5NH': 'Forest River / Cargo Trailer (USA)',
};

function decodeCountry(firstChar: string): string {
  if ('1457'.includes(firstChar)) return 'United States';
  if (firstChar === '2') return 'Canada';
  if (firstChar === '3') return 'Mexico';
  if (firstChar === 'J') return 'Japan';
  if (firstChar === 'K') return 'South Korea';
  if (firstChar === 'L') return 'China';
  if (firstChar === 'S') return 'United Kingdom';
  if (firstChar === 'V') return 'France / Spain';
  if (firstChar === 'W') return 'Germany';
  if (firstChar === 'Y') return 'Sweden / Northern Europe';
  if (firstChar === 'Z') return 'Italy';
  if (firstChar === '6') return 'Australia';
  if (firstChar === '9') return 'Brazil / South America';
  return 'International';
}

export function decodeVin(input: string): VinDecodeResult {
  const raw = String(input || '');
  const cleaned = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
  const hasForbiddenChars = /[IOQ]/.test(cleaned);
  const isLengthValid = cleaned.length === 17;

  if (!isLengthValid || hasForbiddenChars) {
    return {
      raw,
      cleaned,
      isLengthValid,
      hasForbiddenChars,
      checkDigitValid: false,
      expectedCheckDigit: '',
      actualCheckDigit: cleaned[8] || '',
      modelYear: null,
      country: cleaned ? decodeCountry(cleaned[0]) : '',
      manufacturer: cleaned.length >= 3 ? WMI_MAP[cleaned.slice(0, 3)] || 'Standard Manufacturer' : '',
      odometerMandatory: null,
      odometerExplanation: 'Enter all 17 VIN characters (excluding I, O, Q) to check ISO 3779 validity and Federal Odometer rules.',
      summary: hasForbiddenChars
        ? 'Invalid VIN characters: ISO 3779 VINs never contain letters I, O, or Q (check 1 vs I and 0 vs O).'
        : `VIN must be exactly 17 characters (currently ${cleaned.length}).`,
    };
  }

  let sum = 0;
  for (let i = 0; i < 17; i++) {
    const val = TRANSLITERATE[cleaned[i]];
    if (val === undefined) {
      return {
        raw,
        cleaned,
        isLengthValid: true,
        hasForbiddenChars: true,
        checkDigitValid: false,
        expectedCheckDigit: '',
        actualCheckDigit: cleaned[8],
        modelYear: null,
        country: decodeCountry(cleaned[0]),
        manufacturer: WMI_MAP[cleaned.slice(0, 3)] || 'Standard Manufacturer',
        odometerMandatory: null,
        odometerExplanation: 'VIN contains an unrecognized character.',
        summary: 'VIN contains an invalid character.',
      };
    }
    sum += val * WEIGHTS[i];
  }
  const rem = sum % 11;
  const expectedCheckDigit = rem === 10 ? 'X' : String(rem);
  const actualCheckDigit = cleaned[8];
  const checkDigitValid = expectedCheckDigit === actualCheckDigit;

  const yearCode = cleaned[9];
  let modelYear: number | null = null;
  if (YEAR_BASE[yearCode] !== undefined) {
    const pos7IsLetter = /[A-Z]/.test(cleaned[6]);
    const base = YEAR_BASE[yearCode];
    // Per ISO 3779 / 49 CFR 565: if Position 7 is a letter, Model Year is 2010–2039; if numeric, 1980–2009.
    // Note: Some post-2010 vehicles still carry numeric Pos 7 if base+30 <= currentYear+1; handle cleanly:
    modelYear = pos7IsLetter ? base + 30 : base;
    if (!pos7IsLetter && base <= 1996 && base + 30 <= 2027) {
      // Ambiguous older numeric pos 7 vs newer cycle — keep ISO strict rule (pos7 numeric => 1980-2009)
      modelYear = base;
    }
  }

  const country = decodeCountry(cleaned[0]);
  const manufacturer = WMI_MAP[cleaned.slice(0, 3)] || `${country} Manufacturer (${cleaned.slice(0, 3)})`;

  let odometerMandatory: boolean | null = null;
  let odometerExplanation = '';
  if (modelYear !== null) {
    if (modelYear >= 2011) {
      odometerMandatory = true;
      odometerExplanation = `Model Year ${modelYear} falls under the Federal 20-Year Odometer Disclosure Rule (49 CFR § 580.17). You MUST record exact mileage and sign the Odometer Disclosure Statement.`;
    } else {
      odometerMandatory = false;
      odometerExplanation = `Model Year ${modelYear} (2010 or older) is federally EXEMPT from mandatory odometer disclosure under 49 CFR § 580.17, though recording mileage is still recommended.`;
    }
  }

  const summary = checkDigitValid
    ? `Valid ISO-3779 VIN • ${modelYear || 'Unknown Year'} • ${manufacturer}`
    : `Check-digit mismatch at Position 9 (found "${actualCheckDigit}", expected "${expectedCheckDigit}"). Double-check dashboard VIN before printing!`;

  return {
    raw,
    cleaned,
    isLengthValid: true,
    hasForbiddenChars: false,
    checkDigitValid,
    expectedCheckDigit,
    actualCheckDigit,
    modelYear,
    country,
    manufacturer,
    odometerMandatory,
    odometerExplanation,
    summary,
  };
}
