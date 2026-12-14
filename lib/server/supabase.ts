import "server-only";
import type { Medicine } from "@/lib/medverify/types";

/**
 * PROTOTYPE BACKEND (iQOO Builders Cup build).
 *
 * The production site talks to Supabase. This prototype has no database at all:
 * `rpc()` is answered from the in-memory synthetic registry below, so every page
 * and API route works end-to-end with fictional data and nothing is stored.
 * All brands, GTINs (GS1 restricted 04x prefix), batches and serials are made up.
 */

export function isBackendConfigured(): boolean {
  return true;
}

type Med = Omit<Medicine, "isDemo">;

const MEDS: Med[] = [
  {
    gtin: "00400000000015", brandName: "Pyrexa 650 (demo)", genericName: "Paracetamol",
    composition: "Paracetamol IP 650 mg", dosageForm: "Tablet", packSize: "Strip of 15 tablets",
    manufacturer: "Demo Pharma Labs Pvt. Ltd. (fictional)", mfgLicence: "DEMO/MFG/2024/0001", rxRequired: false,
    drugClass: "Analgesic & antipyretic",
    uses: ["Fever", "Mild to moderate pain such as headache, toothache and body ache"],
    sideEffects: ["Usually well tolerated at normal doses", "Rarely: skin rash or allergic reaction"],
    warnings: [
      "Do not take more than the label dose or more than 4 g of paracetamol in 24 hours (adults)",
      "Overdose can cause serious liver damage even if you feel well, so seek help immediately",
      "Check other medicines for hidden paracetamol to avoid a double dose",
    ],
    interactions: ["Other paracetamol-containing products (risk of overdose)", "Warfarin: regular use may increase its effect"],
    storage: "Store below 30°C in a dry place, away from children",
  },
  {
    gtin: "00400000000022", brandName: "Amoxa 500 (demo)", genericName: "Amoxicillin",
    composition: "Amoxicillin trihydrate IP eq. to amoxicillin 500 mg", dosageForm: "Capsule", packSize: "Strip of 10 capsules",
    manufacturer: "Demo Pharma Labs Pvt. Ltd. (fictional)", mfgLicence: "DEMO/MFG/2024/0001", rxRequired: true,
    drugClass: "Penicillin-class antibiotic",
    uses: ["Bacterial infections of the ear, nose, throat, chest, urinary tract and skin"],
    sideEffects: ["Diarrhoea", "Nausea", "Skin rash"],
    warnings: [
      "Do NOT take if you are allergic to penicillin or other beta-lactam antibiotics",
      "Seek urgent help for swelling of the face or throat, wheezing or a severe rash",
      "Finish the full course prescribed, even if you feel better",
    ],
    interactions: ["Methotrexate: levels may rise", "Warfarin: bleeding risk may increase", "Allopurinol: higher chance of skin rash"],
    storage: "Store below 25°C in a dry place",
  },
  {
    gtin: "00400000000039", brandName: "Glucora 500 (demo)", genericName: "Metformin",
    composition: "Metformin hydrochloride IP 500 mg", dosageForm: "Tablet", packSize: "Strip of 10 tablets",
    manufacturer: "Sample Remedies Pvt. Ltd. (fictional)", mfgLicence: "DEMO/MFG/2023/0042", rxRequired: true,
    drugClass: "Biguanide (antidiabetic)",
    uses: ["Type 2 diabetes, alongside diet and exercise"],
    sideEffects: ["Stomach upset, nausea or diarrhoea (often settles)", "Metallic taste"],
    warnings: ["Take with or after meals", "Tell your doctor about kidney problems", "Long-term use can lower vitamin B12"],
    interactions: ["Alcohol: raises lactic acidosis risk", "Iodinated contrast agents"],
    storage: "Store below 30°C",
  },
  {
    gtin: "00400000000046", brandName: "Statora 10 (demo)", genericName: "Atorvastatin",
    composition: "Atorvastatin calcium IP eq. to atorvastatin 10 mg", dosageForm: "Tablet", packSize: "Strip of 10 tablets",
    manufacturer: "Sample Remedies Pvt. Ltd. (fictional)", mfgLicence: "DEMO/MFG/2023/0042", rxRequired: true,
    drugClass: "Statin (lipid-lowering)",
    uses: ['Lowers LDL ("bad") cholesterol', "Reduces the risk of heart attack and stroke"],
    sideEffects: ["Muscle aches", "Headache", "Indigestion"],
    warnings: ["Report unexplained muscle pain, tenderness or weakness to your doctor", "Not for use in pregnancy or while breastfeeding"],
    interactions: ["Clarithromycin and some antifungals: raise statin levels", "Large amounts of grapefruit juice"],
    storage: "Store below 30°C",
  },
  {
    gtin: "00400000000053", brandName: "Azitra 500 (demo)", genericName: "Azithromycin",
    composition: "Azithromycin dihydrate IP eq. to azithromycin 500 mg", dosageForm: "Tablet", packSize: "Strip of 3 tablets",
    manufacturer: "Demo Pharma Labs Pvt. Ltd. (fictional)", mfgLicence: "DEMO/MFG/2024/0001", rxRequired: true,
    drugClass: "Macrolide antibiotic",
    uses: ["Bacterial infections of the chest, throat, ear and skin"],
    sideEffects: ["Diarrhoea", "Nausea", "Abdominal pain"],
    warnings: ["Can affect heart rhythm (QT prolongation)", "Finish the full course prescribed"],
    interactions: ["Antacids containing aluminium or magnesium", "Other medicines that prolong the QT interval", "Warfarin"],
    storage: "Store below 30°C",
  },
  {
    gtin: "00400000000060", brandName: "Cetrix 10 (demo)", genericName: "Cetirizine",
    composition: "Cetirizine hydrochloride IP 10 mg", dosageForm: "Tablet", packSize: "Strip of 10 tablets",
    manufacturer: "Sample Remedies Pvt. Ltd. (fictional)", mfgLicence: "DEMO/MFG/2023/0042", rxRequired: false,
    drugClass: "Antihistamine",
    uses: ["Allergic rhinitis (hay fever)", "Itchy skin and hives"],
    sideEffects: ["Drowsiness", "Dry mouth", "Headache"],
    warnings: ["May cause drowsiness: take care when driving"],
    interactions: ["Alcohol and other sedating medicines"],
    storage: "Store below 30°C",
  },
  {
    gtin: "00400000000077", brandName: "Pantora 40 (demo)", genericName: "Pantoprazole",
    composition: "Pantoprazole sodium IP eq. to pantoprazole 40 mg", dosageForm: "Tablet", packSize: "Strip of 15 tablets",
    manufacturer: "Demo Pharma Labs Pvt. Ltd. (fictional)", mfgLicence: "DEMO/MFG/2024/0001", rxRequired: true,
    drugClass: "Proton-pump inhibitor",
    uses: ["Acid reflux (GERD) and heartburn", "Stomach and duodenal ulcers"],
    sideEffects: ["Headache", "Diarrhoea", "Nausea"],
    warnings: ["Swallow whole before a meal", "Long-term use can lower magnesium and vitamin B12"],
    interactions: ["Ketoconazole / itraconazole: absorption reduced", "High-dose methotrexate"],
    storage: "Store below 30°C",
  },
  {
    gtin: "00400000000084", brandName: "Amlora 5 (demo)", genericName: "Amlodipine",
    composition: "Amlodipine besilate IP eq. to amlodipine 5 mg", dosageForm: "Tablet", packSize: "Strip of 15 tablets",
    manufacturer: "Sample Remedies Pvt. Ltd. (fictional)", mfgLicence: "DEMO/MFG/2023/0042", rxRequired: true,
    drugClass: "Calcium-channel blocker",
    uses: ["High blood pressure", "Angina (chest pain)"],
    sideEffects: ["Ankle swelling", "Flushing", "Headache"],
    warnings: ["Stand up slowly if you feel dizzy"],
    interactions: ["Simvastatin: dose limit applies", "Other blood-pressure medicines: additive effect"],
    storage: "Store below 30°C",
  },
];

type Batch = { gtin: string; batchNo: string; mfgDate: string; expiryDate: string; status: string; note?: string };
const BATCHES: Batch[] = [
  { gtin: "00400000000015", batchNo: "PX26A04", mfgDate: "2026-04-01", expiryDate: "2029-03-31", status: "ok" },
  {
    gtin: "00400000000022", batchNo: "AMX2507", mfgDate: "2025-07-01", expiryDate: "2027-06-30", status: "nsq",
    note: "Synthetic scenario: this batch is listed as Not of Standard Quality after failing a dissolution test. Do not use it; return it to the pharmacy.",
  },
  { gtin: "00400000000022", batchNo: "AMX2602", mfgDate: "2026-02-01", expiryDate: "2028-01-31", status: "ok" },
  { gtin: "00400000000039", batchNo: "GL2311", mfgDate: "2023-11-01", expiryDate: "2025-10-31", status: "ok" },
  { gtin: "00400000000046", batchNo: "ST2602", mfgDate: "2026-02-01", expiryDate: "2028-01-31", status: "ok" },
  { gtin: "00400000000053", batchNo: "AZ2605", mfgDate: "2026-05-01", expiryDate: "2028-04-30", status: "ok" },
  { gtin: "00400000000060", batchNo: "CT2604", mfgDate: "2026-04-01", expiryDate: "2029-03-31", status: "ok" },
  { gtin: "00400000000077", batchNo: "PN2601", mfgDate: "2026-01-01", expiryDate: "2028-12-31", status: "ok" },
  { gtin: "00400000000084", batchNo: "AL2603", mfgDate: "2026-03-01", expiryDate: "2029-02-28", status: "ok" },
];

type Unit = { serial: string; gtin: string; batchNo: string; scanCount: number; firstScannedAt: string | null };
const UNITS: Unit[] = [
  { serial: "PTGEN0001", gtin: "00400000000015", batchNo: "PX26A04", scanCount: 1, firstScannedAt: null },
  { serial: "PTGEN0002", gtin: "00400000000015", batchNo: "PX26A04", scanCount: 2, firstScannedAt: null },
  { serial: "PTNSQ0001", gtin: "00400000000022", batchNo: "AMX2507", scanCount: 0, firstScannedAt: null },
  { serial: "PTAMX0001", gtin: "00400000000022", batchNo: "AMX2602", scanCount: 0, firstScannedAt: null },
  { serial: "PTEXP0001", gtin: "00400000000039", batchNo: "GL2311", scanCount: 0, firstScannedAt: null },
  { serial: "PTCLN0001", gtin: "00400000000046", batchNo: "ST2602", scanCount: 147, firstScannedAt: "2026-03-02T10:14:00+05:30" },
  { serial: "PTAZI0001", gtin: "00400000000053", batchNo: "AZ2605", scanCount: 0, firstScannedAt: null },
  { serial: "PTCET0001", gtin: "00400000000060", batchNo: "CT2604", scanCount: 0, firstScannedAt: null },
  { serial: "PTPAN0001", gtin: "00400000000077", batchNo: "PN2601", scanCount: 0, firstScannedAt: null },
  { serial: "PTAML0001", gtin: "00400000000084", batchNo: "AL2603", scanCount: 0, firstScannedAt: null },
];

const CLONE_THRESHOLD = 25;
const asMedicine = (m: Med): Medicine => ({ ...m, isDemo: true });

function verifyMedicine(a: Record<string, unknown>) {
  const gtin = String(a.p_gtin ?? "");
  const batchNo = a.p_batch ? String(a.p_batch).trim().toUpperCase() : null;
  const serial = a.p_serial ? String(a.p_serial).trim().toUpperCase() : null;
  const expiry = a.p_expiry ? String(a.p_expiry) : null;

  const med = MEDS.find((m) => m.gtin === gtin);
  if (!med) {
    return { verdict: "unknown", reasons: ["This product code is not in the synthetic registry."], medicine: null, batch: null, unit: null };
  }
  const batch = batchNo ? BATCHES.find((b) => b.gtin === gtin && b.batchNo === batchNo) : undefined;
  const batchJson = batch
    ? { batchNo: batch.batchNo, mfgDate: batch.mfgDate, expiryDate: batch.expiryDate, status: batch.status }
    : null;
  const out = (verdict: string, reasons: string[], unit: Unit | null = null) => ({
    verdict,
    reasons,
    medicine: asMedicine(med),
    batch: batchJson,
    unit: unit ? { scanCount: unit.scanCount, firstScannedAt: unit.firstScannedAt } : null,
  });

  if (!batchNo) return out("suspicious", ["No batch number was read from the pack, so the batch cannot be checked."]);
  if (!batch) return out("suspicious", ["The manufacturer never issued this batch number for this product."]);
  if (batch.status !== "ok") return out("alert", [batch.note ?? "This batch has been flagged by the regulator."]);
  if (expiry && expiry !== batch.expiryDate) {
    return out("suspicious", ["The expiry date printed on the pack does not match the manufacturer record."]);
  }
  const unit = serial ? UNITS.find((u) => u.serial === serial) : undefined;
  if (serial && !unit) return out("suspicious", ["This serial number was never issued by the manufacturer."]);
  if (unit && unit.batchNo !== batch.batchNo) return out("suspicious", ["This serial number belongs to a different batch."], unit);
  if (unit && unit.scanCount > CLONE_THRESHOLD) {
    return out(
      "cloned",
      [`This exact code has been verified ${unit.scanCount} times. A genuine pack is normally checked only a few times, so the code may have been copied onto fake packs.`],
      unit,
    );
  }
  if (batch.expiryDate < new Date().toISOString().slice(0, 10)) {
    return out("expired", ["This batch is genuine but expired. Do not use it."], unit ?? null);
  }
  const reasons = ["Product, batch and serial match the manufacturer record."];
  if (!serial) reasons.push("No serial number was read, so this specific pack could not be checked.");
  return out("genuine", reasons, unit ?? null);
}

function searchMedicines(a: Record<string, unknown>) {
  const q = String(a.p_query ?? "").trim().toLowerCase();
  if (q.length < 2) return [];
  return MEDS.filter(
    (m) => m.brandName.toLowerCase().includes(q) || m.genericName.toLowerCase().includes(q) || m.gtin === q,
  )
    .sort((x, y) => x.brandName.localeCompare(y.brandName))
    .slice(0, 10)
    .map(asMedicine);
}

/** Answer an RPC from synthetic data. Writes (waitlist, contact, report) are accepted and discarded. */
export async function rpc<T = unknown>(
  fn: string,
  args: Record<string, unknown>,
): Promise<{ data: T | null; error: { message: string; code?: string } | null }> {
  switch (fn) {
    case "verify_medicine":
      return { data: verifyMedicine(args) as T, error: null };
    case "search_medicines":
      return { data: searchMedicines(args) as T, error: null };
    case "join_waitlist":
    case "send_contact_message":
    case "report_medicine":
      return { data: null, error: null };
    default:
      return { data: null, error: { message: `unknown prototype rpc ${fn}` } };
  }
}
