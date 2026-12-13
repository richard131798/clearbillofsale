import { jsPDF } from 'jspdf';
import { STATE_BY_CODE } from '../data/states';
import { SALE_TYPE_BY_ID } from '../data/saleTypes';

export type TitleStatus = 'clean' | 'salvage' | 'rebuilt' | 'duplicate' | 'no_title';

export interface BillOfSalePayload {
  stateCode: string;
  saleType: string;
  lang: 'en' | 'es';
  saleDate: string;
  saleTime: string;
  county: string;
  // Parties
  sellerName: string;
  coSellerName: string;
  sellerAddress: string;
  sellerPhone: string;
  sellerId: string;
  buyerName: string;
  buyerAddress: string;
  buyerPhone: string;
  buyerId: string;
  // Item / Vehicle
  year: string;
  make: string;
  model: string;
  bodyColor: string;
  identifier: string;
  titleNumber: string;
  titleStatus?: TitleStatus;
  odometer: string;
  odometerStatus: 'actual' | 'exceeds' | 'not_actual' | 'exempt';
  // Financial & Clauses
  price: string;
  paymentMethod: string;
  asIs: boolean;
  noLienWarranty: boolean;
  includeOdometerBlock: boolean;
  includeNotaryBlock: boolean;
  includeWitnesses?: boolean;
  dualCopy: boolean;
  includeClosingChecklist: boolean;
  includeDepositReceipt: boolean;
  depositAmount: string;
  balanceDueDate: string;
  conditionNotes: string;
  blankMode?: boolean;
}

export interface PdfGenerateOptions {
  watermark: boolean;
  sampleDemo?: boolean;
}

const ONES = [
  '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
  'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen',
];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function chunkToWords(n: number): string {
  let out = '';
  if (n >= 100) {
    out += ONES[Math.floor(n / 100)] + ' Hundred';
    n %= 100;
    if (n > 0) out += ' ';
  }
  if (n >= 20) {
    out += TENS[Math.floor(n / 10)];
    if (n % 10 > 0) out += '-' + ONES[n % 10];
  } else if (n > 0) {
    out += ONES[n];
  }
  return out;
}

export function numberToUsdWords(raw: string): string {
  const cleaned = String(raw || '').replace(/[^0-9.]/g, '');
  if (!cleaned) return '';
  const num = Number(cleaned);
  if (!Number.isFinite(num) || num < 0 || num > 999999999) return '';
  if (num === 0) return 'Zero Dollars (Bona Fide Family Gift)';
  const dollars = Math.floor(num);
  const cents = Math.round((num - dollars) * 100);
  const parts: string[] = [];
  const millions = Math.floor(dollars / 1_000_000);
  const thousands = Math.floor((dollars % 1_000_000) / 1_000);
  const rest = dollars % 1_000;
  if (millions) parts.push(`${chunkToWords(millions)} Million`);
  if (thousands) parts.push(`${chunkToWords(thousands)} Thousand`);
  if (rest) parts.push(chunkToWords(rest));
  const dollarStr = parts.join(' ') || 'Zero';
  const centsStr = String(cents).padStart(2, '0');
  return `${dollarStr} Dollar${dollars === 1 ? '' : 's'} and ${centsStr}/100`;
}

export function getJurisdictionTerm(stateCode: string, lang: 'en' | 'es' = 'en'): string {
  const code = (stateCode || 'CA').toUpperCase();
  if (code === 'LA') return lang === 'es' ? 'Parroquia (Parish)' : 'Parish';
  if (code === 'AK') return lang === 'es' ? 'Distrito (Borough)' : 'Borough';
  if (code === 'DC') return lang === 'es' ? 'Distrito' : 'District';
  return lang === 'es' ? 'Condado' : 'County';
}

const MONTHS_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const MONTHS_ES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

export function formatLegalDateTime(saleDate: string, saleTime: string, lang: 'en' | 'es' = 'en'): string {
  const dStr = String(saleDate || '').trim();
  const tStr = String(saleTime || '').trim();
  let formattedDate = '';
  const m = dStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) {
    const yr = Number(m[1]);
    const mo = Number(m[2]) - 1;
    const dy = Number(m[3]);
    if (mo >= 0 && mo < 12 && dy >= 1 && dy <= 31) {
      formattedDate = lang === 'es' ? `${dy} de ${MONTHS_ES[mo]} de ${yr}` : `${MONTHS_EN[mo]} ${dy}, ${yr}`;
    } else {
      formattedDate = dStr;
    }
  } else if (dStr) {
    formattedDate = dStr;
  } else {
    return lang === 'es' ? '____ / ____ / 20____' : '____ / ____ / 20____';
  }

  if (!tStr) return formattedDate;
  const tm = tStr.match(/^(\d{1,2}):(\d{2})/);
  if (!tm) return `${formattedDate} ${tStr}`;
  let hh = Number(tm[1]);
  const mm = tm[2];
  const ampm = hh >= 12 ? 'PM' : 'AM';
  hh = hh % 12 || 12;
  return lang === 'es' ? `${formattedDate}, ${hh}:${mm} ${ampm}` : `${formattedDate} at ${hh}:${mm} ${ampm}`;
}

export function formatOdometerDisplay(raw: string, odometerLabel = 'Odometer Reading (Miles)', lang: 'en' | 'es' = 'en'): string {
  const s = String(raw || '').trim();
  if (!s) return '';
  if (/^\d[\d,]*$/.test(s)) {
    const n = Number(s.replace(/,/g, ''));
    if (Number.isFinite(n)) {
      const isHours = /hour/i.test(odometerLabel);
      const unit = isHours ? (lang === 'es' ? 'horas' : 'hrs') : (lang === 'es' ? 'millas' : 'miles');
      return `${n.toLocaleString('en-US')} ${unit}`;
    }
  }
  return s;
}

const ES_SALE_TYPE_NAMES: Record<string, string> = {
  car: 'Auto / Camioneta / SUV',
  motorcycle: 'Motocicleta / Scooter',
  boat: 'Bote / Embarcación y Motor',
  trailer: 'Remolque / Trailer',
  rv: 'Casa Rodante / RV / Camper',
  atv: 'ATV / UTV / Cuatrimoto',
  golfcart: 'Carrito de Golf',
  equipment: 'Tractor / Maquinaria Pesada',
  horse: 'Caballo / Ganado',
  general: 'Propiedad Personal General',
  installment: 'Compraventa a Plazos',
  gift: 'Regalo Familiar ($0)',
};

const TITLE_STATUS_LABELS: Record<'en' | 'es', Record<TitleStatus, string>> = {
  en: {
    clean: 'Clean Title',
    salvage: 'SALVAGE Title Brand',
    rebuilt: 'REBUILT / Reconstructed Title',
    duplicate: 'Duplicate Title',
    no_title: 'No Title — Bill of Sale Only',
  },
  es: {
    clean: 'Título Limpio (Clean Title)',
    salvage: 'Título SALVAGE (Pérdida Total)',
    rebuilt: 'Título REBUILT (Reconstruido)',
    duplicate: 'Título Duplicado',
    no_title: 'Sin Título — Solo Bill of Sale',
  },
};

const LABELS = {
  en: {
    docTitle: 'BILL OF SALE',
    buyerCopy: 'BUYER COPY',
    sellerCopy: 'SELLER COPY',
    originalCopy: 'ORIGINAL RECORD',
    stateRef: 'State Reference',
    dateLabel: 'Date & Time of Sale',
    secParties: '1. SELLER & BUYER INFORMATION',
    seller: 'SELLER (TRANSFEROR)',
    buyer: 'BUYER (TRANSFEREE)',
    name: 'Full Legal Name',
    coSeller: 'Co-Seller (Joint Title)',
    addr: 'Street Address',
    phone: 'Phone / Email',
    idDoc: 'DL / ID # (Optional)',
    secItem: '2. PROPERTY / VEHICLE DESCRIPTION',
    year: 'Year',
    make: 'Make / Brand',
    model: 'Model / Trim / Spec',
    color: 'Color / Body',
    titleNo: 'Title # & Status',
    titleFallback: 'On Hand / See Title',
    secPrice: '3. PURCHASE PRICE & PAYMENT TERMS',
    priceLabel: 'Total Purchase Price',
    writtenAmtLabel: 'Written Amount',
    paymentLabel: 'Payment Method & Terms',
    paymentFallback: 'Cash / Cashier’s Check in Full',
    giftText: '$0.00 (Bona Fide Family Gift — Love & Affection)',
    secWarranties: '4. WARRANTY, LIEN-FREE & AS-IS DISCLOSURE',
    asIsClause:
      'AS-IS, WHERE-IS CONDITION (UCC § 2-316): The Buyer acknowledges inspecting the described property (or waiving inspection) and accepts it strictly "AS-IS" and "WHERE-IS" with all faults. Seller makes NO express or implied warranties of merchantability, fitness for a particular purpose, or future mechanical condition.',
    nonAsIsClause:
      'CONDITION REPRESENTATION: Seller represents that the property operates as disclosed in the Condition & Disclosed Items notes below at the time of delivery.',
    lienClause:
      'TITLE & LIEN-FREE WARRANTY: Seller certifies they are the lawful owner with full legal authority to sell and transfer ownership, and warrants that the property is free and clear of all undisclosed liens, loans, UCC filings, taxes, or encumbrances.',
    salvageBrandClause:
      'TITLE BRAND DISCLOSURE: Buyer expressly acknowledges that the described vehicle carries a SALVAGE or REBUILT/RECONSTRUCTED title brand, has prior major damage or insurer total-loss history, and is accepted as disclosed.',
    noTitleClause:
      'NO-TITLE TRANSFER DISCLOSURE: Both parties acknowledge no physical Certificate of Title is being transferred at closing; Buyer assumes responsibility for bonded title, VIN inspection, or state registration requirements.',
    notesLabel: 'Condition Notes, Disclosed Defects & Included Items',
    secOdom: '5. FEDERAL ODOMETER DISCLOSURE STATEMENT (49 CFR § 580)',
    odomIntro:
      'Federal law (and state law, if applicable) requires that Seller state the mileage upon transfer of ownership for non-exempt motor vehicles (Model Year 2011 and newer). Failure to complete or providing a false statement may result in fines and/or imprisonment.',
    odomRead: 'Recorded Odometer Reading (no tenths):',
    odomActual: 'I hereby certify that to the best of my knowledge the odometer reading reflects the ACTUAL MILEAGE of the vehicle.',
    odomExceeds: 'I hereby certify that the odometer reading reflects mileage IN EXCESS OF ITS MECHANICAL LIMITS.',
    odomNotActual: 'WARNING — ODOMETER DISCREPANCY: The odometer reading is NOT THE ACTUAL MILEAGE.',
    odomExempt: 'EXEMPT: Vehicle is federally exempt from odometer disclosure (Model Year 2010 or older, GVWR >16,000 lbs, or non-motorized).',
    secSigs: 'EXECUTION & SIGNATURES',
    sigNotice:
      'By signing below under penalty of perjury, Seller transfers all right, title, and interest in the property described above to Buyer on the date and time listed, and Buyer accepts delivery and assumes full legal responsibility and risk of loss thereafter.',
    sellerSig: 'Seller Signature',
    coSellerSig: 'Co-Seller Signature (Joint "AND" Title)',
    buyerSig: 'Buyer Signature',
    witness1Sig: 'Witness #1 Signature (Required for LA Authentic Act)',
    witness2Sig: 'Witness #2 Signature (Required for LA Authentic Act)',
    dateSig: 'Date Signed',
    printedName: 'Printed Name',
    secNotary: 'NOTARY PUBLIC ACKNOWLEDGMENT',
    notarySig: 'Notary Public Signature',
    notaryExp: 'My Commission Expires: _______________',
    notarySeal: '[ OFFICIAL NOTARY SEAL ]',
    draftWatermark: 'SAMPLE DRAFT — NOT FOR DMV FILING',
    footerDraft: 'FREE DRAFT PREVIEW — ClearBillOfSale.com (Unlock 3-in-1 Clean Pack at ClearBillOfSale.com/builder/)',
    footerPro: 'ClearBillOfSale.com — Private-Party Bill of Sale Record • Keep with signed Certificate of Title',
    footerSample: 'CLEAN SAMPLE DEMO — ClearBillOfSale.com (Sample data only — print test to verify 300-DPI clarity)',
    // Deposit page
    depTitle: 'HOLD DEPOSIT RECEIPT & BALANCE AGREEMENT',
    depSub: (stName: string, code: string) => `Companion Receipt for ${stName} (${code}) Private Sale • Non-Binding Until Cleared Final Funds`,
    depRecLbl: 'DEPOSIT RECEIVED TODAY',
    depTotLbl: 'AGREED TOTAL PRICE',
    depBalLbl: 'REMAINING BALANCE DUE',
    depWordsLbl: 'Deposit Written Amount',
    depRowDate: 'Date Received',
    depRowSeller: 'Seller (Recipient)',
    depRowBuyer: 'Buyer (Depositor)',
    depRowVeh: 'Vehicle / Property',
    depRowDue: 'Balance Due Deadline',
    depDueFallback: 'Within 3 business days (or agreed bank closing date)',
    depTerms: [
      '1. HOLD PERIOD: Seller agrees to remove the vehicle/property from public sale and hold it exclusively for Buyer until the Balance Due Deadline listed above.',
      '2. CREDIT AT CLOSING: The deposit amount shown above will be credited in full toward the Agreed Total Price upon receipt of the Remaining Balance in cleared funds (cash or bank-verified cashier’s check).',
      '3. DEFAULT / REFUND TERMS: If Seller fails to deliver a clean, transferable title (or fails mandatory state smog/safety rules), Seller shall refund 100% of this deposit immediately. If Buyer fails to pay the remaining balance by the deadline without written extension, Seller may retain the deposit as agreed liquidated damages for taking the vehicle off the market (or refund if mutually agreed in writing).',
      '4. NO TRANSFER OF POSSESSION: Title, keys, and legal ownership remain exclusively with Seller until the full balance is paid and the signed Bill of Sale + Certificate of Title are delivered.',
    ],
    depSigSeller: 'Seller Signature & Date (Receipt Acknowledged)',
    depSigBuyer: 'Buyer Signature & Date',
    // Checklist page
    chkTitle: (stUpper: string) => `${stUpper} CLOSING-DAY & POST-SALE LIABILITY CHECKLIST`,
    chkSub: (agency: string, form: string) => `Included Bonus Sheet • ${agency} (${form})`,
    chkStatTitle: (stUpper: string, code: string) => `${stUpper} (${code}) CRITICAL STATUTORY RULES`,
    chkFormLbl: 'Official Form',
    chkWinLbl: 'Buyer Title Window',
    chkDaysUnit: 'days',
    chkPlateLbl: 'License Plates',
    chkNoticeLbl: 'Seller Release of Liability',
    chkPortalLbl: 'Official Agency Portal',
    chkBlock1Title: 'AT THE CLOSING TABLE (BEFORE HANDING OVER KEYS OR CASH)',
    chkBlock1Items: (stName: string, notaryReq: boolean) => [
      'Match the 17-digit VIN on the driver-side dashboard plate, door jamb sticker, and Certificate of Title character-for-character.',
      'Confirm cleared payment inside the buyer’s bank branch (watch the teller print any cashier’s check; never accept mailed checks or third-party escrow).',
      'Verify government photo ID of buyer/seller and confirm every co-owner listed with "AND" on the front of the title signs both title and Bill of Sale.',
      notaryReq
        ? `${stName} NOTARY ALERT: Do NOT pre-sign at home. Both parties must sign in front of a commissioned Notary Public${stName === 'Louisiana' ? ' plus two (2) witnesses' : ''}.`
        : 'Fill in exact Date AND Time of Handover on both BUYER COPY and SELLER COPY (protects against post-sale toll/camera tickets).',
      'Take clear smartphone photos of the fully signed front and back of the Certificate of Title before parting ways.',
    ],
    chkBlock2Title: (stUpper: string) => `WITHIN 24 HOURS AFTER SALE (${stUpper} LIABILITY SHIELD)`,
    chkBlock2Items: (plateNote: string, noticeForm: string, taxRange: string, days: number, pitfall: string) => [
      `License Plate Action: ${plateNote}`,
      `Seller Notice Filing: Complete ${noticeForm} BEFORE canceling your auto insurance policy (prevents automatic insurance-lapse DMV fines).`,
      'Remove the vehicle from your toll transponder account (E-ZPass / FasTrak / SunPass / TxTag / Good To Go!) immediately.',
      `Buyer Registration: Apply for title & pay estimated state tax (${taxRange}) within ${days} days to avoid late penalties.`,
      `State Pitfall Reminder: ${pitfall}`,
    ],
  },
  es: {
    docTitle: 'CONTRATO DE COMPRAVENTA (BILL OF SALE)',
    buyerCopy: 'COPIA DEL COMPRADOR',
    sellerCopy: 'COPIA DEL VENDEDOR',
    originalCopy: 'REGISTRO ORIGINAL',
    stateRef: 'Referencia Estatal',
    dateLabel: 'Fecha y Hora de Venta',
    secParties: '1. DATOS DEL VENDEDOR Y COMPRADOR',
    seller: 'VENDEDOR (TRANSFERENTE)',
    buyer: 'COMPRADOR (ADQUIRENTE)',
    name: 'Nombre Legal Completo',
    coSeller: 'Co-Vendedor (Título Conjunto)',
    addr: 'Dirección Postal',
    phone: 'Teléfono / Correo',
    idDoc: 'Licencia / ID (Opcional)',
    secItem: '2. DESCRIPCIÓN DEL VEHÍCULO O PROPIEDAD',
    year: 'Año',
    make: 'Marca',
    model: 'Modelo / Detalles',
    color: 'Color / Carrocería',
    titleNo: 'N.º Título y Estado',
    titleFallback: 'En mano / Ver Título',
    secPrice: '3. PRECIO DE COMPRA Y FORMA DE PAGO',
    priceLabel: 'Precio Total de Compra',
    writtenAmtLabel: 'Monto en Letras (USD)',
    paymentLabel: 'Método y Condiciones de Pago',
    paymentFallback: 'Efectivo / Cheque de Caja Verificado',
    giftText: '$0.00 (Regalo Familiar Genuino — Sin Pago Monetario)',
    secWarranties: '4. CLÁUSULA "TAL COMO ESTÁ" (AS-IS) Y LIBRE DE GRAVÁMENES',
    asIsClause:
      'CONDICIÓN "TAL COMO ESTÁ" (AS-IS, UCC § 2-316): El Comprador reconoce haber inspeccionado el bien (o renunciado a la inspección) y lo acepta estrictamente "AS-IS" (tal como está) con todos sus defectos. El Vendedor NO otorga garantías expresas ni implícitas de comerciabilidad o estado mecánico futuro.',
    nonAsIsClause:
      'DECLARACIÓN DE ESTADO: El Vendedor declara que la propiedad funciona conforme a las notas de estado descritas abajo al momento de la entrega.',
    lienClause:
      'GARANTÍA DE TÍTULO LIBRE DE DEUDAS: El Vendedor certifica ser el propietario legítimo con plena autoridad legal para vender y garantiza que el bien está libre de préstamos, embargos (liens) o gravámenes no declarados.',
    salvageBrandClause:
      'DIVULGACIÓN DE TÍTULO SALVAGE / REBUILT: El Comprador reconoce expresamente que el vehículo cuenta con título SALVAGE o REBUILT (reconstruido) con historial de daño previo y acepta la compra bajo esta condición.',
    noTitleClause:
      'VENTA SIN TÍTULO FÍSICO: Ambas partes reconocen que no se entrega Certificado de Título en este acto; el Comprador asume el trámite de título afianzado (bonded title) o inspección estatal.',
    notesLabel: 'Notas de Estado, Defectos Declarados y Artículos Incluidos',
    secOdom: '5. DECLARACIÓN FEDERAL DE ODÓMETRO (49 CFR § 580)',
    odomIntro:
      'La ley federal exige declarar el millaje exacto al transferir vehículos motorizados año modelo 2011 o posteriores. Una declaración falsa puede conllevar multas o prisión.',
    odomRead: 'Lectura del Odómetro (sin décimas):',
    odomActual: 'Certifico que, a mi leal saber y entender, la lectura refleja el MILLAJE REAL del vehículo.',
    odomExceeds: 'Certifico que el millaje EXCEDE LOS LÍMITES MECÁNICOS del odómetro.',
    odomNotActual: 'ADVERTENCIA: La lectura del odómetro NO ES EL MILLAJE REAL.',
    odomExempt: 'EXENTO: Vehículo exento por ley federal (año 2010 o anterior, GVWR >16,000 lb, o sin motor).',
    secSigs: 'FIRMAS Y EJECUCIÓN DEL CONTRATO',
    sigNotice:
      'Al firmar abajo bajo pena de perjurio, el Vendedor transfiere todo derecho, título e interés sobre el bien descrito al Comprador en la fecha y hora indicadas, y el Comprador asume plena responsabilidad legal a partir de este momento.',
    sellerSig: 'Firma del Vendedor',
    coSellerSig: 'Firma del Co-Vendedor (Título "AND")',
    buyerSig: 'Firma del Comprador',
    witness1Sig: 'Firma del Testigo #1 (Requerido en LA)',
    witness2Sig: 'Firma del Testigo #2 (Requerido en LA)',
    dateSig: 'Fecha de Firma',
    printedName: 'Nombre Impreso',
    secNotary: 'CERTIFICACIÓN DE NOTARIO PÚBLICO',
    notarySig: 'Firma del Notario Público',
    notaryExp: 'Vencimiento de Comisión: _______________',
    notarySeal: '[ SELLO OFICIAL DE NOTARIO ]',
    draftWatermark: 'BORRADOR — NO VÁLIDO PARA DMV',
    footerDraft: 'BORRADOR GRATUITO — ClearBillOfSale.com (Desbloquee el paquete 3-en-1 en ClearBillOfSale.com/builder/)',
    footerPro: 'ClearBillOfSale.com — Contrato de Compraventa Privada • Conserve junto al Título firmado',
    footerSample: 'MUESTRA LIMPIA — ClearBillOfSale.com (Datos de ejemplo para probar la calidad de impresión 300-DPI)',
    // Deposit page (ES)
    depTitle: 'RECIBO DE DEPÓSITO EN GARANTÍA Y SALDO PENDIENTE',
    depSub: (stName: string, code: string) => `Recibo complementario para venta privada en ${stName} (${code}) • Sin transferencia hasta pago total`,
    depRecLbl: 'DEPÓSITO RECIBIDO HOY',
    depTotLbl: 'PRECIO TOTAL ACORDADO',
    depBalLbl: 'SALDO RESTANTE A PAGAR',
    depWordsLbl: 'Depósito en Letras (USD)',
    depRowDate: 'Fecha de Recibo',
    depRowSeller: 'Vendedor (Receptor)',
    depRowBuyer: 'Comprador (Depositante)',
    depRowVeh: 'Vehículo / Propiedad',
    depRowDue: 'Fecha Límite del Saldo',
    depDueFallback: 'Dentro de 3 días hábiles (o fecha acordada en banco)',
    depTerms: [
      '1. PERÍODO DE RESERVA: El Vendedor acuerda retirar el vehículo/propiedad de la venta pública y reservarlo exclusivamente para el Comprador hasta la Fecha Límite del Saldo indicada arriba.',
      '2. ABONO AL CIERRE: El depósito recibido hoy se acreditará íntegramente al Precio Total Acordado al liquidar el Saldo Restante en fondos verificados (efectivo o cheque de caja verificado en banco).',
      '3. INCUMPLIMIENTO / REEMBOLSO: Si el Vendedor no puede entregar título limpio transferible (o falla inspección estatal obligatoria), reembolsará el 100% del depósito de inmediato. Si el Comprador no paga el saldo antes del vencimiento sin prórroga escrita, el Vendedor podrá retener el depósito como compensación acordada.',
      '4. SIN ENTREGA DE POSESIÓN: El título, las llaves y la propiedad legal permanecen exclusivamente con el Vendedor hasta liquidar el saldo total y firmar el Bill of Sale + Certificado de Título.',
    ],
    depSigSeller: 'Firma del Vendedor y Fecha (Recibo Confirmado)',
    depSigBuyer: 'Firma del Comprador y Fecha',
    // Checklist page (ES)
    chkTitle: (stUpper: string) => `LISTA DE CIERRE Y LIBERACIÓN DE RESPONSABILIDAD (${stUpper})`,
    chkSub: (agency: string, form: string) => `Hoja Adicional Incluida • ${agency} (${form})`,
    chkStatTitle: (stUpper: string, code: string) => `REGLAS CLAVE DEL DMV EN ${stUpper} (${code})`,
    chkFormLbl: 'Formulario Oficial',
    chkWinLbl: 'Plazo del Comprador',
    chkDaysUnit: 'días',
    chkPlateLbl: 'Placas / Matrícula',
    chkNoticeLbl: 'Aviso de Venta (Vendedor)',
    chkPortalLbl: 'Portal Oficial DMV',
    chkBlock1Title: 'EN LA MESA DE CIERRE (ANTES DE ENTREGAR LLAVES O DINERO)',
    chkBlock1Items: (stName: string, notaryReq: boolean) => [
      'Verifique el VIN de 17 dígitos carácter por carácter en el tablero, marco de la puerta del conductor y Certificado de Título.',
      'Confirme el pago dentro de la sucursal bancaria del comprador (vea al cajero imprimir el cheque de caja; nunca acepte cheques enviados por correo ni depósitos de terceros).',
      'Compare la identificación oficial con foto y verifique que todos los copropietarios unidos por "AND" en el título firmen tanto el título como el contrato.',
      notaryReq
        ? `ALERTA DE NOTARIO (${stName}): NO firme en casa. Ambas partes deben firmar frente a un Notario Público autorizado${stName === 'Louisiana' ? ' junto con dos (2) testigos' : ''}.`
        : 'Anote la Fecha y Hora EXACTA de entrega en ambas copias (Comprador y Vendedor) para protegerse de multas de peaje o cámaras.',
      'Tome fotos claras con su teléfono del frente y reverso del Certificado de Título ya firmado antes de retirarse.',
    ],
    chkBlock2Title: (stUpper: string) => `DENTRO DE LAS 24 HORAS POSTERIORES (${stUpper})`,
    chkBlock2Items: (plateNote: string, noticeForm: string, taxRange: string, days: number, pitfall: string) => [
      `Acción con las Placas: ${plateNote}`,
      `Aviso al DMV: Presente ${noticeForm} ANTES de cancelar su seguro de auto (evita multas automáticas del DMV por falta de seguro).`,
      'Elimine el vehículo de su cuenta de peaje electrónico (E-ZPass / FasTrak / SunPass / TxTag) inmediatamente.',
      `Registro del Comprador: Solicite el cambio de título y pague el impuesto estatal estimado (${taxRange}) en un plazo de ${days} días.`,
      `Advertencia Estatal: ${pitfall}`,
    ],
  },
};

function fmtCurrency(raw: string, giftFallback: string): string {
  const cleaned = String(raw || '').replace(/[^0-9.]/g, '');
  if (cleaned === '') return '$____________';
  const num = Number(cleaned);
  if (!Number.isFinite(num)) return raw;
  if (num === 0) return giftFallback;
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }).format(num);
}

function drawFooterAndWatermark(
  doc: jsPDF,
  L: typeof LABELS.en,
  opts: PdfGenerateOptions,
  pageW: number,
  pageH: number,
  M: number
) {
  if (opts.watermark) {
    doc.saveGraphicsState();
    doc.setTextColor(210, 180, 160);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(34);
    doc.text(L.draftWatermark, pageW / 2, pageH / 2 + 40, { align: 'center', angle: 36 });
    doc.restoreGraphicsState();
  }

  doc.setDrawColor(226, 232, 240);
  doc.line(M, pageH - 28, pageW - M, pageH - 28);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  const foot = opts.sampleDemo ? L.footerSample : opts.watermark ? L.footerDraft : L.footerPro;
  doc.text(foot, M, pageH - 16);
}

function drawBillOfSalePage(
  doc: jsPDF,
  data: BillOfSalePayload,
  copyBadge: string,
  opts: PdfGenerateOptions
) {
  const lang: 'en' | 'es' = data.lang === 'es' ? 'es' : 'en';
  const L = LABELS[lang];
  const st = STATE_BY_CODE[data.stateCode] || STATE_BY_CODE.CA;
  const preset = SALE_TYPE_BY_ID[data.saleType] || SALE_TYPE_BY_ID.car;
  const jurisTerm = getJurisdictionTerm(st.code, lang);
  const presetDisplay = lang === 'es' ? (ES_SALE_TYPE_NAMES[preset.id] || preset.shortName) : preset.name;
  const titleStatus: TitleStatus = data.titleStatus || 'clean';
  const titleStatusLabel = TITLE_STATUS_LABELS[lang][titleStatus];
  const needsWitnesses = Boolean((data.includeNotaryBlock && st.code === 'LA') || data.includeWitnesses);

  const pageW = 612;
  const pageH = 792;
  const M = 36;
  const W = pageW - M * 2;
  let y = 32;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageH - 42) {
      drawFooterAndWatermark(doc, L, opts, pageW, pageH, M);
      doc.addPage('letter', 'portrait');
      y = 36;
    }
  };

  // Header Band
  doc.setFillColor(15, 37, 55);
  doc.rect(M, y, W, 52, 'F');
  doc.setFillColor(180, 83, 9);
  doc.rect(M, y + 52, W, 3, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('times', 'bold');
  doc.setFontSize(lang === 'es' ? 14.5 : 17);
  doc.text(`${st.name.toUpperCase()} ${L.docTitle}`, M + 12, y + 22);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(226, 232, 240);
  doc.text(`${presetDisplay}  •  ${L.stateRef}: ${st.dmvAgency} (${st.dmvFormNumber})`, M + 12, y + 38, { maxWidth: W - 132 });

  doc.setFillColor(180, 83, 9);
  const badgeW = Math.max(88, doc.getTextWidth(copyBadge) + 18);
  doc.roundedRect(M + W - badgeW - 10, y + 12, badgeW, 18, 3, 3, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text(copyBadge, M + W - badgeW / 2 - 10, y + 24, { align: 'center' });
  y += 64;

  // Date & Jurisdiction (Parish for LA, Borough for AK, County otherwise)
  doc.setDrawColor(215, 208, 196);
  doc.setFillColor(250, 248, 244);
  doc.rect(M, y, W, 24, 'FD');
  doc.setTextColor(15, 37, 55);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(`${L.dateLabel}:`, M + 8, y + 15);
  doc.setFont('helvetica', 'normal');
  const dateDisplay = data.blankMode
    ? '____ / ____ / 20____   ___:___ AM/PM'
    : formatLegalDateTime(data.saleDate, data.saleTime, lang);
  doc.text(dateDisplay, M + 104, y + 15);

  doc.setFont('helvetica', 'bold');
  doc.text(`${jurisTerm}:`, M + W / 2 + 12, y + 15);
  doc.setFont('helvetica', 'normal');
  const countyText = data.county && !data.blankMode ? `${data.county}, ${st.code}` : `____________________, ${st.code}`;
  doc.text(countyText, M + W / 2 + 16 + doc.getTextWidth(`${jurisTerm}:`), y + 15);
  y += 32;

  const sectionHeader = (title: string) => {
    doc.setFillColor(241, 245, 249);
    doc.setDrawColor(203, 213, 225);
    doc.rect(M, y, W, 16, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(15, 37, 55);
    doc.text(title, M + 7, y + 11);
    y += 20;
  };

  // Section 1: Seller & Buyer
  sectionHeader(L.secParties);
  const colW = (W - 10) / 2;
  const hasCoSeller = Boolean(data.coSellerName && data.coSellerName.trim());
  const partyBoxH = hasCoSeller ? 84 : 74;
  doc.setDrawColor(203, 213, 225);
  doc.rect(M, y, colW, partyBoxH);
  doc.rect(M + colW + 10, y, colW, partyBoxH);

  const renderParty = (
    x: number,
    role: string,
    name: string,
    coName: string,
    addr: string,
    phone: string,
    idDoc: string
  ) => {
    let py = y + 11;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(180, 83, 9);
    doc.text(role, x + 7, py);
    py += 13;

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text(`${L.name}:`, x + 7, py);
    doc.setFont('helvetica', 'normal');
    doc.text(name || '______________________________', x + 82, py, { maxWidth: colW - 88 });
    py += 12;

    if (hasCoSeller) {
      doc.setFont('helvetica', 'bold');
      doc.text(`${L.coSeller}:`, x + 7, py);
      doc.setFont('helvetica', 'normal');
      doc.text(coName || '—', x + 98, py, { maxWidth: colW - 104 });
      py += 12;
    }

    doc.setFont('helvetica', 'bold');
    doc.text(`${L.addr}:`, x + 7, py);
    doc.setFont('helvetica', 'normal');
    doc.text(addr || '______________________________', x + 82, py, { maxWidth: colW - 88 });
    py += 15;

    doc.setFont('helvetica', 'bold');
    doc.text(`${L.phone}:`, x + 7, py);
    doc.setFont('helvetica', 'normal');
    doc.text(phone || '________________________', x + 82, py, { maxWidth: colW - 88 });
    py += 12;

    doc.setFont('helvetica', 'bold');
    doc.text(`${L.idDoc}:`, x + 7, py);
    doc.setFont('helvetica', 'normal');
    doc.text(idDoc || (data.blankMode ? '____________________' : 'N/A'), x + 98, py, { maxWidth: colW - 104 });
  };

  renderParty(M, L.seller, data.sellerName, data.coSellerName, data.sellerAddress, data.sellerPhone, data.sellerId);
  renderParty(M + colW + 10, L.buyer, data.buyerName, '', data.buyerAddress, data.buyerPhone, data.buyerId);
  y += partyBoxH + 10;

  // Section 2: Property / Vehicle Grid
  sectionHeader(L.secItem);
  const gridH = 54;
  doc.setDrawColor(203, 213, 225);
  doc.rect(M, y, W, gridH);
  doc.line(M, y + 27, M + W, y + 27);
  doc.line(M + 68, y, M + 68, y + 27);
  doc.line(M + 200, y, M + 200, y + 27);
  doc.line(M + 405, y, M + 405, y + 27);
  doc.line(M + 245, y + 27, M + 245, y + 54);
  doc.line(M + 405, y + 27, M + 405, y + 54);

  const cell = (x: number, cy: number, lbl: string, val: string, mono = false, maxW = 120) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(100, 116, 139);
    doc.text(lbl.toUpperCase(), x + 5, cy + 9);
    doc.setFont(mono ? 'courier' : 'helvetica', 'bold');
    doc.setFontSize(mono ? 9.0 : 8.2);
    doc.setTextColor(15, 23, 42);
    doc.text(String(val || (data.blankMode ? '____________' : '—')), x + 5, cy + 21, { maxWidth: maxW });
  };

  const formattedOdom = formatOdometerDisplay(data.odometer, preset.odometerLabel, lang);
  const titleCellVal = data.titleNumber
    ? `${data.titleNumber} (${titleStatusLabel})`
    : data.blankMode
      ? `________ (${titleStatusLabel})`
      : `${titleStatusLabel}`;

  cell(M, y, L.year, data.year, false, 58);
  cell(M + 68, y, L.make, data.make, false, 122);
  cell(M + 200, y, L.model, data.model, false, 196);
  cell(M + 405, y, L.color, data.bodyColor, false, 126);

  cell(M, y + 27, preset.idLabel, data.identifier || '____________________', true, 235);
  cell(
    M + 245,
    y + 27,
    preset.hasOdometer ? preset.odometerLabel : L.titleNo,
    preset.hasOdometer ? (formattedOdom || (data.blankMode ? '____________' : 'N/A')) : titleCellVal,
    false,
    150
  );
  cell(M + 405, y + 27, L.titleNo, titleCellVal, false, 128);
  y += gridH + 10;

  // Section 3: Purchase Price (Numeric + Tamper-Proof Written Words)
  sectionHeader(L.secPrice);
  const priceWords = data.blankMode ? '' : numberToUsdWords(data.price);
  const priceBoxH = priceWords || data.blankMode ? 42 : 30;
  doc.setDrawColor(203, 213, 225);
  doc.setFillColor(254, 249, 238);
  doc.rect(M, y, W, priceBoxH, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(146, 64, 14);
  doc.text(L.priceLabel.toUpperCase(), M + 8, y + 11);
  doc.setFontSize(12);
  doc.setTextColor(15, 37, 55);
  doc.text(data.blankMode ? '$________________' : fmtCurrency(data.price, L.giftText), M + 8, y + 24);
  if (priceWords) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7.4);
    doc.setTextColor(120, 53, 15);
    doc.text(`${L.writtenAmtLabel}: ${priceWords}`, M + 8, y + 36, { maxWidth: W - 16 });
  } else if (data.blankMode) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7.4);
    doc.setTextColor(120, 53, 15);
    doc.text(`${L.writtenAmtLabel}: ______________________________________________________ Dollars`, M + 8, y + 36);
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text(L.paymentLabel.toUpperCase(), M + 210, y + 11);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(15, 23, 42);
  doc.text(
    data.paymentMethod || (data.blankMode ? '____________________________' : L.paymentFallback),
    M + 210,
    y + 23,
    { maxWidth: W - 218 }
  );
  y += priceBoxH + 8;

  // Section 4: Warranties, Title Brand Disclosure & Condition
  sectionHeader(L.secWarranties);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(30, 41, 59);
  const w1 = doc.splitTextToSize(data.asIs ? L.asIsClause : L.nonAsIsClause, W - 8);
  doc.text(w1, M + 4, y + 6);
  y += w1.length * 9.8 + 4;

  if (data.noLienWarranty) {
    const w2 = doc.splitTextToSize(L.lienClause, W - 8);
    doc.text(w2, M + 4, y + 6);
    y += w2.length * 9.8 + 4;
  }

  if (titleStatus === 'salvage' || titleStatus === 'rebuilt') {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(146, 64, 14);
    const wBrand = doc.splitTextToSize(L.salvageBrandClause, W - 8);
    doc.text(wBrand, M + 4, y + 6);
    y += wBrand.length * 9.8 + 4;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(30, 41, 59);
  } else if (titleStatus === 'no_title') {
    const wNoT = doc.splitTextToSize(L.noTitleClause, W - 8);
    doc.text(wNoT, M + 4, y + 6);
    y += wNoT.length * 9.8 + 4;
  }

  if (data.conditionNotes && data.conditionNotes.trim()) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(15, 37, 55);
    doc.text(`${L.notesLabel}:`, M + 4, y + 8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    const notesLines = doc.splitTextToSize(data.conditionNotes.trim(), W - 8);
    doc.text(notesLines, M + 4, y + 18);
    y += 14 + notesLines.length * 9.8 + 4;
  }

  // Section 5: Optional Federal Odometer Disclosure
  if (data.includeOdometerBlock && preset.hasOdometer) {
    ensureSpace(105);
    sectionHeader(L.secOdom);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(51, 65, 85);
    const oi = doc.splitTextToSize(L.odomIntro, W - 8);
    doc.text(oi, M + 4, y + 6);
    y += oi.length * 9.2 + 6;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(15, 37, 55);
    doc.text(`${L.odomRead}  ${formattedOdom || '________________'}`, M + 4, y + 5);
    y += 14;

    const optsList: [BillOfSalePayload['odometerStatus'], string][] = [
      ['actual', L.odomActual],
      ['exceeds', L.odomExceeds],
      ['not_actual', L.odomNotActual],
      ['exempt', L.odomExempt],
    ];
    for (const [key, label] of optsList) {
      const checked = !data.blankMode && data.odometerStatus === key;
      doc.setDrawColor(15, 37, 55);
      doc.rect(M + 6, y - 5, 8, 8);
      if (checked) {
        doc.setFillColor(15, 37, 55);
        doc.rect(M + 7.5, y - 3.5, 5, 5, 'F');
      }
      doc.setFont('helvetica', checked ? 'bold' : 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(30, 41, 59);
      const lines = doc.splitTextToSize(label, W - 24);
      doc.text(lines, M + 19, y + 1.5);
      y += Math.max(10.5, lines.length * 9.2) + 2;
    }
    y += 5;
  }

  // Signatures Block
  const neededSigSpace = (hasCoSeller ? 148 : 112) + (needsWitnesses ? 44 : 0);
  ensureSpace(neededSigSpace);
  const sigHeaderNum = data.includeOdometerBlock && preset.hasOdometer ? '6' : '5';
  sectionHeader(`${sigHeaderNum}. ${L.secSigs}`);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7.5);
  doc.setTextColor(51, 65, 85);
  const sn = doc.splitTextToSize(L.sigNotice, W - 8);
  doc.text(sn, M + 4, y + 5);
  y += sn.length * 9.2 + 15;

  const drawSigCol = (x: number, sy: number, sigLbl: string, printed: string) => {
    doc.setDrawColor(15, 37, 55);
    doc.line(x, sy + 12, x + colW - 76, sy + 12);
    doc.line(x + colW - 68, sy + 12, x + colW, sy + 12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(71, 85, 105);
    doc.text(sigLbl, x, sy + 21);
    doc.text(L.dateSig, x + colW - 68, sy + 21);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(15, 23, 42);
    doc.text(`${L.printedName}: ${printed || '______________________'}`, x, sy + 33);
  };

  drawSigCol(M, y, L.sellerSig, data.sellerName);
  drawSigCol(M + colW + 10, y, L.buyerSig, data.buyerName);
  y += 40;

  if (hasCoSeller) {
    drawSigCol(M, y, L.coSellerSig, data.coSellerName);
    y += 40;
  }

  if (needsWitnesses) {
    drawSigCol(M, y, L.witness1Sig, '');
    drawSigCol(M + colW + 10, y, L.witness2Sig, '');
    y += 40;
  }

  // Optional Notary Block (uses Parish for LA, Borough for AK, County otherwise)
  if (data.includeNotaryBlock) {
    ensureSpace(118);
    const notaryNum = data.includeOdometerBlock && preset.hasOdometer ? '7' : '6';
    sectionHeader(`${notaryNum}. ${L.secNotary}`);
    doc.setDrawColor(180, 83, 9);
    doc.setFillColor(255, 253, 247);
    doc.rect(M, y, W, 90, 'FD');

    const notaryVenueEn = `State of ${st.name}   •   ${jurisTerm} of ${data.county && !data.blankMode ? data.county : '_____________________'}\nOn this ____ day of __________________, 20____, before me personally appeared the above-named Seller and/or Buyer, known to me (or satisfactorily proven via government photo ID) to be the person(s) whose name(s) are subscribed to this instrument, and acknowledged executing the same freely and voluntarily.`;
    const notaryVenueEs = `Estado de ${st.name}   •   ${jurisTerm} de ${data.county && !data.blankMode ? data.county : '____________________'}\nEl día ____ de __________________, 20____, comparecieron personalmente ante mí el Vendedor y/o Comprador arriba nombrados, debidamente identificados, y reconocieron haber firmado este documento libre y voluntariamente.`;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(30, 41, 59);
    const nb = doc.splitTextToSize(lang === 'es' ? notaryVenueEs : notaryVenueEn, W - 132);
    doc.text(nb, M + 8, y + 13);

    doc.setDrawColor(148, 163, 184);
    doc.setLineDashPattern([3, 2], 0);
    doc.rect(M + W - 114, y + 10, 104, 70);
    doc.setLineDashPattern([], 0);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(148, 163, 184);
    doc.text(L.notarySeal, M + W - 62, y + 47, { align: 'center' });

    doc.setDrawColor(15, 37, 55);
    doc.line(M + 8, y + 64, M + 210, y + 64);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(71, 85, 105);
    doc.text(L.notarySig, M + 8, y + 74);
    doc.setFont('helvetica', 'normal');
    doc.text(L.notaryExp, M + 225, y + 74);
    y += 98;
  }

  drawFooterAndWatermark(doc, L, opts, pageW, pageH, M);
}

function drawDepositReceiptPage(doc: jsPDF, data: BillOfSalePayload, opts: PdfGenerateOptions) {
  const lang: 'en' | 'es' = data.lang === 'es' ? 'es' : 'en';
  const L = LABELS[lang];
  const st = STATE_BY_CODE[data.stateCode] || STATE_BY_CODE.CA;
  const pageW = 612;
  const pageH = 792;
  const M = 36;
  const W = pageW - M * 2;
  let y = 36;

  doc.setFillColor(15, 37, 55);
  doc.rect(M, y, W, 48, 'F');
  doc.setFillColor(180, 83, 9);
  doc.rect(M, y + 48, W, 3, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('times', 'bold');
  doc.setFontSize(lang === 'es' ? 14 : 16);
  doc.text(L.depTitle, M + 12, y + 22);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.3);
  doc.setTextColor(226, 232, 240);
  doc.text(L.depSub(st.name, st.code), M + 12, y + 38);
  y += 66;

  // NEVER fabricate a fake $500 deposit when the user leaves depositAmount empty!
  const cleanTotal = String(data.price || '').replace(/[^0-9.]/g, '');
  const cleanDep = String(data.depositAmount || '').replace(/[^0-9.]/g, '');
  const hasTotal = !data.blankMode && cleanTotal !== '' && Number.isFinite(Number(cleanTotal));
  const hasDep = !data.blankMode && cleanDep !== '' && Number.isFinite(Number(cleanDep));
  const totalNum = hasTotal ? Number(cleanTotal) : 0;
  const depNum = hasDep ? Number(cleanDep) : 0;
  const balNum = hasTotal && hasDep ? Math.max(0, totalNum - depNum) : null;
  const fmt = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

  doc.setDrawColor(203, 213, 225);
  doc.setFillColor(254, 249, 238);
  doc.rect(M, y, W, 62, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(146, 64, 14);
  doc.text(L.depRecLbl, M + 12, y + 16);
  doc.text(L.depTotLbl, M + 195, y + 16);
  doc.text(L.depBalLbl, M + 375, y + 16);

  doc.setFontSize(14);
  doc.setTextColor(15, 37, 55);
  doc.text(hasDep ? fmt(depNum) : '$____________', M + 12, y + 36);
  doc.text(hasTotal ? fmt(totalNum) : '$____________', M + 195, y + 36);
  doc.text(balNum !== null ? fmt(balNum) : '$____________', M + 375, y + 36);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  const depWords = hasDep ? numberToUsdWords(String(depNum)) : '_____________________________________________ Dollars';
  doc.text(`${L.depWordsLbl}: ${depWords}`, M + 12, y + 52);
  y += 78;

  const veh = [data.year, data.make, data.model].filter(Boolean).join(' ') || (lang === 'es' ? 'Vehículo / Propiedad Descrita' : 'Described Property / Vehicle');
  const dueFormatted = data.balanceDueDate && !data.blankMode
    ? formatLegalDateTime(data.balanceDueDate, '', lang)
    : L.depDueFallback;
  const rows: [string, string][] = [
    [L.depRowDate, data.blankMode ? '____ / ____ / 20____' : formatLegalDateTime(data.saleDate, '', lang)],
    [L.depRowSeller, `${data.sellerName || '________________'} (${data.sellerPhone || '—'})`],
    [L.depRowBuyer, `${data.buyerName || '________________'} (${data.buyerPhone || '—'})`],
    [L.depRowVeh, `${veh}  •  VIN / ID: ${data.identifier || '________________'}`],
    [L.depRowDue, dueFormatted],
  ];
  doc.setDrawColor(203, 213, 225);
  for (const [k, v] of rows) {
    doc.rect(M, y, W, 24);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(15, 37, 55);
    doc.text(k, M + 8, y + 15);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(30, 41, 59);
    doc.text(v, M + 150, y + 15, { maxWidth: W - 158 });
    y += 24;
  }
  y += 14;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(30, 41, 59);
  for (const t of L.depTerms) {
    const ls = doc.splitTextToSize(t, W - 8);
    doc.text(ls, M + 4, y);
    y += ls.length * 11 + 8;
  }

  y += 26;
  const colW = (W - 14) / 2;
  doc.setDrawColor(15, 37, 55);
  doc.line(M, y, M + colW, y);
  doc.line(M + colW + 14, y, M + W, y);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(L.depSigSeller, M, y + 12);
  doc.text(L.depSigBuyer, M + colW + 14, y + 12);

  drawFooterAndWatermark(doc, L, opts, pageW, pageH, M);
}

function drawClosingChecklistPage(doc: jsPDF, data: BillOfSalePayload, opts: PdfGenerateOptions) {
  const lang: 'en' | 'es' = data.lang === 'es' ? 'es' : 'en';
  const L = LABELS[lang];
  const st = STATE_BY_CODE[data.stateCode] || STATE_BY_CODE.CA;
  const pageW = 612;
  const pageH = 792;
  const M = 36;
  const W = pageW - M * 2;
  let y = 36;

  doc.setFillColor(15, 37, 55);
  doc.rect(M, y, W, 48, 'F');
  doc.setFillColor(180, 83, 9);
  doc.rect(M, y + 48, W, 3, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('times', 'bold');
  doc.setFontSize(lang === 'es' ? 13.5 : 15.5);
  doc.text(L.chkTitle(st.name.toUpperCase()), M + 12, y + 22);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.3);
  doc.setTextColor(226, 232, 240);
  doc.text(L.chkSub(st.dmvAgency, st.dmvFormNumber), M + 12, y + 38);
  y += 64;

  // State quick reference card
  doc.setDrawColor(180, 83, 9);
  doc.setFillColor(254, 249, 238);
  doc.rect(M, y, W, 76, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(146, 64, 14);
  doc.text(L.chkStatTitle(st.name.toUpperCase(), st.code), M + 10, y + 14);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.1);
  doc.setTextColor(15, 37, 55);
  doc.text(`• ${L.chkFormLbl}: ${st.dmvFormNumber}   |   ${L.chkWinLbl}: ${st.transferDays} ${L.chkDaysUnit}`, M + 10, y + 29);
  doc.text(`• ${L.chkPlateLbl}: ${st.plateNote}`, M + 10, y + 43, { maxWidth: W - 20 });
  doc.text(`• ${L.chkNoticeLbl}: ${st.sellerNoticeForm}`, M + 10, y + 57, { maxWidth: W - 20 });
  doc.setFont('helvetica', 'bold');
  doc.text(`• ${L.chkPortalLbl}: ${st.dmvOfficialUrl}`, M + 10, y + 70);
  y += 92;

  const drawChecklistBlock = (title: string, items: string[]) => {
    doc.setFillColor(241, 245, 249);
    doc.setDrawColor(203, 213, 225);
    doc.rect(M, y, W, 17, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.4);
    doc.setTextColor(15, 37, 55);
    doc.text(title, M + 8, y + 11.5);
    y += 24;

    for (const item of items) {
      doc.setDrawColor(15, 37, 55);
      doc.rect(M + 6, y - 6, 8.5, 8.5);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.3);
      doc.setTextColor(30, 41, 59);
      const lines = doc.splitTextToSize(item, W - 24);
      doc.text(lines, M + 20, y + 1);
      y += Math.max(12.5, lines.length * 10.2) + 5;
    }
    y += 8;
  };

  drawChecklistBlock(L.chkBlock1Title, L.chkBlock1Items(st.name, st.notaryRequired));
  drawChecklistBlock(
    L.chkBlock2Title(st.name.toUpperCase()),
    L.chkBlock2Items(st.plateNote, st.sellerNoticeForm, st.salesTaxRange, st.transferDays, st.pitfall)
  );

  drawFooterAndWatermark(doc, L, opts, pageW, pageH, M);
}

export function generateBillOfSalePdf(data: BillOfSalePayload, opts: PdfGenerateOptions): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'letter', compress: true });
  const L = LABELS[data.lang === 'es' ? 'es' : 'en'];

  if (data.dualCopy && !opts.sampleDemo) {
    drawBillOfSalePage(doc, data, L.buyerCopy, opts);
    doc.addPage('letter', 'portrait');
    drawBillOfSalePage(doc, data, L.sellerCopy, opts);
  } else {
    drawBillOfSalePage(doc, data, opts.sampleDemo ? 'CLEAN DEMO' : L.originalCopy, opts);
  }

  if (data.includeDepositReceipt && !opts.sampleDemo) {
    doc.addPage('letter', 'portrait');
    drawDepositReceiptPage(doc, data, opts);
  }

  if (data.includeClosingChecklist && !opts.sampleDemo) {
    doc.addPage('letter', 'portrait');
    drawClosingChecklistPage(doc, data, opts);
  }

  const st = (data.stateCode || 'US').toLowerCase();
  const typeSlug = (data.saleType || 'vehicle').toLowerCase();
  const suffix = opts.sampleDemo
    ? 'clean-sample-demo'
    : opts.watermark
      ? 'draft-preview'
      : data.dualCopy
        ? 'pro-3in1-pack'
        : 'pro-clean';
  doc.save(`clearbillofsale-${st}-${typeSlug}-${suffix}.pdf`);
}

export const SAMPLE_DEMO_PAYLOAD: BillOfSalePayload = {
  stateCode: 'CA',
  saleType: 'car',
  lang: 'en',
  saleDate: '2026-12-04',
  saleTime: '14:30',
  county: 'Orange County',
  sellerName: 'David K. Kowalski',
  coSellerName: '',
  sellerAddress: '1428 Harbor Ridge Rd, Costa Mesa, CA 92626',
  sellerPhone: '(714) 555-0192',
  sellerId: 'CA DL #D4829104',
  buyerName: 'Maria E. Alvarez',
  buyerAddress: '892 Sycamore Ave, Irvine, CA 92604',
  buyerPhone: '(949) 555-0148',
  buyerId: 'CA DL #F9182301',
  year: '2019',
  make: 'Toyota',
  model: 'RAV4 XLE AWD',
  bodyColor: 'Magnetic Gray Metallic',
  identifier: '2T3P1RFV1KW014829',
  titleNumber: 'CA-84920144',
  titleStatus: 'clean',
  odometer: '64250',
  odometerStatus: 'actual',
  price: '21500',
  paymentMethod: 'Cashier’s Check verified at Chase Branch #412',
  asIs: true,
  noLienWarranty: true,
  includeOdometerBlock: true,
  includeNotaryBlock: true,
  includeWitnesses: false,
  dualCopy: false,
  includeClosingChecklist: false,
  includeDepositReceipt: false,
  depositAmount: '',
  balanceDueDate: '',
  conditionNotes:
    'Sold strictly AS-IS with valid 90-day California Smog Certificate, two smart keys, owner’s manual, and clean title in hand. Minor scuff on front-right alloy wheel disclosed.',
};
