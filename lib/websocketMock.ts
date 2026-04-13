import { TokenCategory } from "../features/tokens/types";

export interface PriceUpdateEvent {
  tokenId: string;
  price: number;
}

export type PriceUpdateHandler = (update: PriceUpdateEvent) => void;

/**
 * Very small mock that periodically emits price updates for random tokens.
 */
export class PriceWebSocketMock {
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private handler: PriceUpdateHandler | null = null;

  constructor(private readonly categories: TokenCategory[]) {}

  subscribe(handler: PriceUpdateHandler) {
    this.handler = handler;
    this.start();
  }

  unsubscribe() {
    this.handler = null;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private start() {
    if (this.intervalId) return;

    this.intervalId = setInterval(() => {
      if (!this.handler) return;

      const category =
        this.categories[Math.floor(Math.random() * this.categories.length)];
      const index = Math.floor(Math.random() * 20);

      const tokenId = `${category}-${index}`;

      const price = +(0.4 + Math.random() * 1.4).toFixed(4);

      this.handler({ tokenId, price });
    }, 1500);
  }
}
