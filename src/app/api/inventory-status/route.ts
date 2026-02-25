import { NextResponse } from "next/server";

interface InventoryItem {
  sku: string;
  name: string;
  category: string;
  availableUnits: number;
  reservedUnits: number;
  inTransit: number;
  lastRestock: string;
  nextRestock: string;
  location: string;
}

const mockInventory: InventoryItem[] = [
  {
    sku: "CAPSA-ISO-BLK",
    name: "Capsa Isotherme Noir",
    category: "isotherme",
    availableUnits: 12_500,
    reservedUnits: 3_200,
    inTransit: 8_000,
    lastRestock: "2026-02-10",
    nextRestock: "2026-03-15",
    location: "Hub Bruxelles",
  },
  {
    sku: "CAPSA-ISO-WHT",
    name: "Capsa Isotherme Blanc",
    category: "isotherme",
    availableUnits: 8_300,
    reservedUnits: 1_800,
    inTransit: 5_000,
    lastRestock: "2026-02-05",
    nextRestock: "2026-03-12",
    location: "Hub Bruxelles",
  },
  {
    sku: "CAPSA-STD-KRF",
    name: "Capsa Standard Kraft",
    category: "standard",
    availableUnits: 25_000,
    reservedUnits: 7_500,
    inTransit: 15_000,
    lastRestock: "2026-02-15",
    nextRestock: "2026-03-20",
    location: "Hub Bruxelles",
  },
  {
    sku: "CAPSA-PRM-GLD",
    name: "Capsa Premium Gold",
    category: "premium",
    availableUnits: 3_200,
    reservedUnits: 900,
    inTransit: 2_000,
    lastRestock: "2026-01-28",
    nextRestock: "2026-03-05",
    location: "Hub Bruxelles",
  },
];

export async function GET() {
  return NextResponse.json({
    status: "operational",
    location: "Bruxelles, Belgique",
    lastUpdated: new Date().toISOString(),
    inventory: mockInventory,
    summary: {
      totalAvailable: mockInventory.reduce((s, i) => s + i.availableUnits, 0),
      totalReserved: mockInventory.reduce((s, i) => s + i.reservedUnits, 0),
      totalInTransit: mockInventory.reduce((s, i) => s + i.inTransit, 0),
    },
  });
}
