/**
 * Single source of truth for outbound affiliate links.
 * Reference products by ASIN in MDX; the URL + tag are built here.
 */

export const AMAZON_TAG = "gas0e0-20";

export type AffiliateProgram = "amazon";

export interface Product {
  asin: string;
  name: string;
  brand?: string;
  program: AffiliateProgram;
  reviewSlug?: string;
}

export const PRODUCTS: Record<string, Product> = {
  // Power tools
  B01DQ19AP0: { asin: "B01DQ19AP0", name: "DeWalt 20V Brushless Drill/Impact Combo (DCK299M2)", brand: "DeWalt", program: "amazon" },
  B08KFNNJF5: { asin: "B08KFNNJF5", name: "Ridgid 15-Amp 10\" Table Saw with Folding Stand", brand: "Ridgid", program: "amazon" },
  B00540JS7C: { asin: "B00540JS7C", name: "DeWalt 12\" Sliding Compound Miter Saw (DWS780)", brand: "DeWalt", program: "amazon" },
  B007QUZ16A: { asin: "B007QUZ16A", name: "DeWalt Lightweight Circular Saw (DWE575SB)", brand: "DeWalt", program: "amazon" },
  B0000CCXU6: { asin: "B0000CCXU6", name: "DeWalt 12.5\" Benchtop Planer (DW734)", brand: "DeWalt", program: "amazon" },
  B07JQM7C28: { asin: "B07JQM7C28", name: "DeWalt 20V Brushless Random Orbit Sander (DCW210B)", brand: "DeWalt", program: "amazon" },
  B073PGP96S: { asin: "B073PGP96S", name: "Kreg Accu-Cut Circular Saw Track System (KMA2700)", brand: "Kreg", program: "amazon" },

  // Hand tools
  B00DPL110Y: { asin: "B00DPL110Y", name: "Estwing Deadhead Rubber Mallet", brand: "Estwing", program: "amazon" },

  // Consumables / accessories
  B0006IUW8G: { asin: "B0006IUW8G", name: "FastCap GluBot Wood Glue Bottle", brand: "FastCap", program: "amazon" },
  B00FQ5ASN8: { asin: "B00FQ5ASN8", name: "1/4\" Wood Dowels (72-pack)", brand: "General Tools", program: "amazon" },
  B09T6ZKDPV: { asin: "B09T6ZKDPV", name: "Self-Centering Countersink Drill Bit Set", program: "amazon" },
  B01H0NV0UI: { asin: "B01H0NV0UI", name: "Bosch 1/4\" x 4\" Impact Drill Bit (TI2143IM)", brand: "Bosch", program: "amazon" },
  B0100IDA9O: { asin: "B0100IDA9O", name: "Hillman 3\" Deck Screws", brand: "Hillman", program: "amazon" },
  B08J1MJ28D: { asin: "B08J1MJ28D", name: "Gorilla Ultimate Waterproof Wood Glue", brand: "Gorilla", program: "amazon" },
  B0195UZDWK: { asin: "B0195UZDWK", name: "DeWalt Torx Bit Set (7-piece)", brand: "DeWalt", program: "amazon" },
  B077F94ZFS: { asin: "B077F94ZFS", name: "Diablo SandNet Sanding Disc Assortment", brand: "Diablo", program: "amazon" },

  // Pi-Gate components
  B0B3M2HKN6: { asin: "B0B3M2HKN6", name: "GeeekPi Raspberry Pi 4 Starter Kit (4GB)", brand: "GeeekPi", program: "amazon" },
  B0B8H42YQ5: { asin: "B0B8H42YQ5", name: "High Voltage Relay Module (2-pack)", program: "amazon" },
  B07GD2BWPY: { asin: "B07GD2BWPY", name: "Edgelec Breadboard Jumper Wires", brand: "Edgelec", program: "amazon" },
  B00002N5LO: { asin: "B00002N5LO", name: "Weller D550 Soldering Iron", brand: "Weller", program: "amazon" },
  B018MGMFDI: { asin: "B018MGMFDI", name: "WAGO Lever-Nut Connector Assortment (75pc)", brand: "WAGO", program: "amazon" },
  B0735BP1K4: { asin: "B0735BP1K4", name: "NC/NO Magnetic Door Sensor Switches", program: "amazon" },
  B082PFXVYX: { asin: "B082PFXVYX", name: "Twidec Photoelectric Proximity Sensor (E3F-20DNL-18)", brand: "Twidec", program: "amazon" },
  B07ZMGW3QJ: { asin: "B07ZMGW3QJ", name: "CQRobot Rain/Water Detection Sensor", brand: "CQRobot", program: "amazon" },
};

export function affiliateUrl(asin: string): string {
  const p = PRODUCTS[asin];
  if (!p) throw new Error(`Unknown ASIN ${asin} — add it to src/data/affiliates.ts`);
  if (p.program === "amazon") {
    return `https://www.amazon.com/dp/${p.asin}/?tag=${AMAZON_TAG}`;
  }
  throw new Error(`Unsupported program for ${asin}`);
}

export function productName(asin: string): string {
  const p = PRODUCTS[asin];
  if (!p) throw new Error(`Unknown ASIN ${asin}`);
  return p.name;
}
