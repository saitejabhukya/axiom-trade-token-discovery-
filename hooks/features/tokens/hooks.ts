"use client";

import { useEffect } from "react";
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { fetchTokens } from "./api";
import { setError, setLoading, setTokens } from "./tokensSlice";
import { Token, TokenCategory } from "./types";

type UseTokensResult = {
  tokens: Token[];
  loading: boolean;
  error: string | null;
  query: UseQueryResult<Token[], Error>;
};

export function useTokens(category: TokenCategory): UseTokensResult {
  const dispatch = useDispatch();

  const query = useQuery<Token[], Error>({
    queryKey: ["tokens", category],
    queryFn: () => fetchTokens(category),
    staleTime: 30_000,
  });

  // Sync to Redux when data changes
  useEffect(() => {
    if (query.isSuccess && query.data) {
      dispatch(setTokens({ category, tokens: query.data }));
      dispatch(setLoading({ category, loading: false }));
      dispatch(setError({ category, error: null }));
    }
  }, [query.isSuccess, query.data, category, dispatch]);

  // Sync errors to Redux
  useEffect(() => {
    if (query.isError && query.error) {
      dispatch(
        setError({
          category,
          error: query.error.message ?? "Unknown error",
        })
      );
      dispatch(setLoading({ category, loading: false }));
    }
  }, [query.isError, query.error, category, dispatch]);

  return {
    tokens: query.data ?? [],
    loading: query.isLoading,
    error: query.error?.message ?? null,
    query,
  };
}
