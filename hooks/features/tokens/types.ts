export type TokenCategory = "new" | "final" | "migrated";

export interface Token {
  id: string;
  symbol: string;
  name: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  liquidity: number;
  chain: string;
  marketCap: number;
  launchTime: string; // ISO string
  category: TokenCategory;
}

export type TokenSortKey =
  | "price"
  | "priceChange24h"
  | "volume24h"
  | "liquidity"
  | "marketCap"
  | "launchTime";

export type TokenSortDirection = "asc" | "desc";

export interface TokensState {
  items: Record<TokenCategory, Token[]>;
  sort: Record<
    TokenCategory,
    {
      key: TokenSortKey;
      direction: TokenSortDirection;
    }
  >;
  loading: Record<TokenCategory, boolean>;
  error: Record<TokenCategory, string | null>;
  livePriceUpdatesEnabled: boolean;
}
