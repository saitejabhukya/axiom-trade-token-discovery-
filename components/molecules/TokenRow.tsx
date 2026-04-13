"use client";

import { memo, useState } from "react";
import { Token } from "../../features/tokens/types";
import { TokenCell } from "./TokenCell";
import { Badge } from "../atoms/Badge";
import { usePriceHighlight } from "../../hooks/usePriceHighlight";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";

interface TokenRowProps {
  token: Token;
}

function TokenRowComponent({ token }: TokenRowProps) {
  const [open, setOpen] = useState(false);
  const priceHighlight = usePriceHighlight(token.price);

  const priceChangeColor =
    token.priceChange24h > 0
      ? "text-emerald-400"
      : token.priceChange24h < 0
      ? "text-rose-400"
      : "text-slate-200";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="grid w-full grid-cols-[1.5fr_repeat(6,1fr)] items-center gap-3 rounded-md border border-transparent bg-slate-900/40 px-4 py-3 text-left transition hover:border-emerald-500/40 hover:bg-slate-900/80">
          <TokenCell>
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-slate-50">
                {token.symbol}
              </span>
              <span className="text-xs text-slate-400">{token.name}</span>
            </div>
          </TokenCell>

          <TokenCell
            align="right"
            className={`${priceHighlight} rounded-sm px-2 py-1 transition-colors`}
          >
            <span className="font-mono text-sm">
              ${token.price.toFixed(4)}
            </span>
          </TokenCell>

          <TokenCell align="right">
            <span className={`font-mono text-sm ${priceChangeColor}`}>
              {token.priceChange24h.toFixed(2)}%
            </span>
          </TokenCell>

          <TokenCell align="right">
            <span className="font-mono text-sm text-slate-100">
              ${token.volume24h.toLocaleString()}
            </span>
          </TokenCell>

          <TokenCell align="right">
            <span className="font-mono text-sm text-slate-100">
              ${token.liquidity.toLocaleString()}
            </span>
          </TokenCell>

          <TokenCell align="center">
            <Badge variant="outline" className="text-xs">
              {token.chain}
            </Badge>
          </TokenCell>

          <TokenCell align="right">
            <span className="font-mono text-sm text-slate-100">
              ${token.marketCap.toLocaleString()}
            </span>
          </TokenCell>
        </button>
      </DialogTrigger>

      <DialogContent className="border-slate-800 bg-slate-950/95">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-slate-50">
            {token.symbol}
            <span className="text-xs font-normal text-slate-400">
              {token.name}
            </span>
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-slate-200">
          <div>
            <p className="text-xs text-slate-500">Price</p>
            <p className="font-mono text-sm">${token.price.toFixed(4)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">24h Change</p>
            <p className={`font-mono text-sm ${priceChangeColor}`}>
              {token.priceChange24h.toFixed(2)}%
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Volume 24h</p>
            <p className="font-mono text-sm">
              ${token.volume24h.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Liquidity</p>
            <p className="font-mono text-sm">
              ${token.liquidity.toLocaleString()}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export const TokenRow = memo(TokenRowComponent);
