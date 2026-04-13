"use client";

import { TokenCategory, Token } from "../../features/tokens/types";
import { useTokens } from "../../features/tokens/hooks";
import { SortHeader } from "../molecules/SortHeader";
import { TokenRow } from "../molecules/TokenRow";
import { SkeletonRow } from "../atoms/SkeletonRow";
import { TooltipIcon } from "../atoms/TooltipIcon";

interface TokenTableProps {
  category: TokenCategory;
}

export function TokenTable({ category }: TokenTableProps) {
  const {
    tokens,
    loading,
    error,
    query,
  } = useTokens(category);

  // TypeScript now knows tokens is Token[]
  const hasTokens: boolean = tokens.length > 0;

  return (
    <div className="space-y-2">
      {/* Header row */}
      <div className="grid grid-cols-[1.5fr_repeat(6,1fr)] gap-3 px-4 pb-2 pt-1 text-[11px] uppercase tracking-[0.08em] text-slate-500">
        <div className="flex items-center gap-1">
          <span>Pair</span>
          <TooltipIcon label="Tradable pair symbol and name" />
        </div>
        <div className="flex items-center justify-end gap-1">
          <SortHeader category={category} sortKey="price" label="Price" />
        </div>
        <div className="flex items-center justify-end gap-1">
          <SortHeader
            category={category}
            sortKey="priceChange24h"
            label="24h %"
          />
        </div>
        <div className="flex items-center justify-end gap-1">
          <SortHeader
            category={category}
            sortKey="volume24h"
            label="Volume 24h"
          />
        </div>
        <div className="flex items-center justify-end gap-1">
          <SortHeader
            category={category}
            sortKey="liquidity"
            label="Liquidity"
          />
        </div>
        <div className="flex items-center justify-center gap-1">
          <span>Chain</span>
        </div>
        <div className="flex items-center justify-end gap-1">
          <SortHeader
            category={category}
            sortKey="marketCap"
            label="Mkt Cap"
          />
        </div>
      </div>

      {/* Content */}
      <div className="space-y-1">
        {loading && !hasTokens &&
          Array.from({ length: 8 }).map((_, i) => <SkeletonRow key={i} />)}

        {!loading && error && (
          <button
            onClick={() => query.refetch()}
            className="flex w-full items-center justify-between rounded-md border border-rose-500/40 bg-rose-950/60 px-4 py-3 text-xs text-rose-200"
          >
            <span>{error}</span>
            <span className="text-[10px] uppercase tracking-[0.12em] text-rose-300/80">
              Tap to retry
            </span>
          </button>
        )}

        {tokens.map((token: Token) => (
          <TokenRow key={token.id} token={token} />
        ))}
      </div>
    </div>
  );
}
