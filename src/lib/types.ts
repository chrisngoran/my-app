export type Currency = "XAF" | "EUR" | "USD";

export type ProcessingMethod = "Washed" | "Natural" | "Honey";

export type ProductCategory = "roasted" | "green" | "micro-lot" | "subscription";

export interface Farmer {
  id: string;
  name: string;
  village: string;
  /** Hectares under coffee */
  plotHectares: number;
  altitudeMetres: number;
  joinedYear: number;
  story: string;
  phone: string;
  /**
   * Portrait under /public, taken with the farmer's consent. None in the demo:
   * pages show initials until the cooperative supplies real photographs.
   */
  photo?: string;
}

export interface QualityRecord {
  moisturePercent: number;
  screenSize: string;
  defectsPer300g: number;
  cuppingScore: number;
}

export interface CoffeeLot {
  /** Traceability code printed as a QR on the packaging, e.g. GV-2026-014 */
  code: string;
  farmerIds: string[];
  harvestDate: string; // ISO date
  processingMethod: ProcessingMethod;
  variety: string;
  weightKg: number;
  quality: QualityRecord;
  notes: string;
}

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  /** Price in FCFA (XAF); other currencies are converted for display only */
  priceXaf: number;
  weightGrams: number;
  lotCode: string;
  roast?: "Light" | "Medium" | "Dark";
  cuppingNotes: string[];
  description: string;
  stock: number;
  image: string; // path under /public
  /** Set for coffee a farmer sells through the marketplace (slug "l-<listing id>"). */
  seller?: { id: number; name: string; village: string };
}

export type OrderStatus = "Pending payment" | "Paid" | "Preparing" | "Out for delivery" | "Delivered";

export type PaymentMethod = "MTN MoMo" | "Orange Money" | "Card";

export interface OrderLine {
  productSlug: string;
  quantity: number;
  unitPriceXaf: number;
}

export interface Order {
  id: string;
  customerName: string;
  city: string;
  createdAt: string; // ISO date-time
  lines: OrderLine[];
  shippingXaf: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
}

export interface FarmerPayment {
  farmerId: string;
  lotCode: string;
  amountXaf: number;
  paidOn: string; // ISO date
  method: "MTN MoMo" | "Orange Money" | "Cash";
}

/** A lot of green coffee the cooperative has for sale to roasters and exporters. */
export interface SaleLot {
  /** The lot code printed on the bags, e.g. "GV-2027-001". */
  code: string;
  /** "Washed", "Natural" or "Honey". */
  process: string;
  /** Arabica variety, e.g. "Java". Empty if not known. */
  variety: string;
  /** Village or area the cherries came from. */
  origin: string;
  /** Altitude range in metres, e.g. "1,700 to 1,900 m". */
  altitude: string;
  /** Grade or screen size, e.g. "Grade 1, screen 17+". */
  grade: string;
  /** Harvest month and year, e.g. "January 2027". */
  harvest: string;
  /** Weight of one bag in kilograms. */
  bagKg: number;
  /** Bags still available. */
  bagsAvailable: number;
}
