import { Token, TokenCategory } from "./types";

const MOCK_LATENCY_MS = 700;

function generateMockToken(id: string, category: TokenCategory): Token {
  const basePrice =
    category === "new" ? 0.5 : category === "final" ? 1.2 : 0.8;
  const random = Math.random();
  return {
    id,
    symbol: `AX${id.substring(0, 3).toUpperCase()}`,
    name: `Axiom ${id.substring(0, 4)}`,
    price: +(basePrice + random * 0.5).toFixed(4),
    priceChange24h: +(random * 20 - 10).toFixed(2),
    volume24h: Math.round(50_000 + random * 500_000),
    liquidity: Math.round(10_000 + random * 100_000),
    chain: random > 0.66 ? "Ethereum" : random > 0.33 ? "BSC" : "Polygon",
    marketCap: Math.round(1_000_000 + random * 10_000_000),
    launchTime: new Date(
      Date.now() - random * 72 * 3600 * 1000
    ).toISOString(),
    category,
  };
}

export async function fetchTokens(category: TokenCategory): Promise<Token[]> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));

  if (Math.random() < 0.05) {
    throw new Error("Network error while fetching tokens.");
  }

  return Array.from({ length: 20 }).map((_, i) =>
    generateMockToken(`${category}-${i}`, category)
  );
}
