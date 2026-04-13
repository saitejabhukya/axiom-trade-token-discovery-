import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  Token,
  TokenCategory,
  TokenSortDirection,
  TokenSortKey,
  TokensState,
} from "./types";

const categories: TokenCategory[] = ["new", "final", "migrated"];

const initialState: TokensState = {
  items: {
    new: [],
    final: [],
    migrated: [],
  },
  sort: {
    new: { key: "launchTime", direction: "desc" },
    final: { key: "priceChange24h", direction: "desc" },
    migrated: { key: "marketCap", direction: "desc" },
  },
  loading: {
    new: false,
    final: false,
    migrated: false,
  },
  error: {
    new: null,
    final: null,
    migrated: null,
  },
  livePriceUpdatesEnabled: true,
};

interface SetTokensPayload {
  category: TokenCategory;
  tokens: Token[];
}

interface SetLoadingPayload {
  category: TokenCategory;
  loading: boolean;
}

interface SetErrorPayload {
  category: TokenCategory;
  error: string | null;
}

interface UpdatePricePayload {
  tokenId: string;
  price: number;
}

interface SetSortPayload {
  category: TokenCategory;
  key: TokenSortKey;
}

export const tokensSlice = createSlice({
  name: "tokens",
  initialState,
  reducers: {
    setTokens(state, action: PayloadAction<SetTokensPayload>) {
      const { category, tokens } = action.payload;
      state.items[category] = tokens;
      state.error[category] = null;
    },
    setLoading(state, action: PayloadAction<SetLoadingPayload>) {
      const { category, loading } = action.payload;
      state.loading[category] = loading;
    },
    setError(state, action: PayloadAction<SetErrorPayload>) {
      const { category, error } = action.payload;
      state.error[category] = error;
    },
    setSort(state, action: PayloadAction<SetSortPayload>) {
      const { category, key } = action.payload;
      const current = state.sort[category];
      const direction: TokenSortDirection =
        current.key === key && current.direction === "desc" ? "asc" : "desc";
      state.sort[category] = { key, direction };
    },
    updatePrice(state, action: PayloadAction<UpdatePricePayload>) {
      if (!state.livePriceUpdatesEnabled) return;
      const { tokenId, price } = action.payload;

      for (const category of categories) {
        const tokens = state.items[category];
        const token = tokens.find((t) => t.id === tokenId);
        if (token) {
          token.price = price;
          break;
        }
      }
    },
    toggleLivePriceUpdates(state, action: PayloadAction<boolean | undefined>) {
      state.livePriceUpdatesEnabled =
        typeof action.payload === "boolean"
          ? action.payload
          : !state.livePriceUpdatesEnabled;
    },
  },
});

export const {
  setTokens,
  setLoading,
  setError,
  setSort,
  updatePrice,
  toggleLivePriceUpdates,
} = tokensSlice.actions;

export default tokensSlice.reducer;
