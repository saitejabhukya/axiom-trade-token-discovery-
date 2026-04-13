"use client";

import { Shell } from "../components/layout/Shell";
import { TokenDiscoveryTabs } from "../components/organisms/TokenDiscoveryTabs";
import { useMockPriceStream } from "../hooks/useMockPriceStream";

export default function Page() {
  useMockPriceStream();
  return (
    <Shell>
      <TokenDiscoveryTabs />
    </Shell>
  );
}
