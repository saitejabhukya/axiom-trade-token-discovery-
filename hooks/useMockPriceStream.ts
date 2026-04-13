"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { PriceWebSocketMock } from "../lib/websocketMock";
import { updatePrice } from "../features/tokens/tokensSlice";
import type { AppDispatch } from "../store/store";

const ws = new PriceWebSocketMock(["new", "final", "migrated"]);

export function useMockPriceStream() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    ws.subscribe((update) => {
      dispatch(updatePrice(update));
    });

    return () => {
      ws.unsubscribe();
    };
  }, [dispatch]);
}
