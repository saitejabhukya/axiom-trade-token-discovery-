"use client";

import { ChevronsUpDown } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setSort } from "../../features/tokens/tokensSlice";
import { TokenCategory, TokenSortKey } from "../../features/tokens/types";
import { RootState } from "../../store/store";

interface SortHeaderProps {
  category: TokenCategory;
  sortKey: TokenSortKey;
  label: string;
}

export function SortHeader({ category, sortKey, label }: SortHeaderProps) {
  const dispatch = useDispatch();
  const sort = useSelector((s: RootState) => s.tokens.sort[category]);

  const active = sort.key === sortKey;
  const direction = active ? sort.direction : undefined;

  return (
    <button
      type="button"
      onClick={() => dispatch(setSort({ category, key: sortKey }))}
      className="group inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.08em] text-slate-400 hover:text-slate-100"
    >
      <span>{label}</span>
      <ChevronsUpDown
        className={`h-3 w-3 transition-transform ${
          active ? "opacity-100" : "opacity-40 group-hover:opacity-80"
        } ${direction === "asc" ? "rotate-180" : ""}`}
      />
    </button>
  );
}
