"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import { TokenTable } from "./TokenTable";

export function TokenDiscoveryTabs() {
  return (
    <Tabs defaultValue="new" className="w-full space-y-4">
      <TabsList className="grid w-full grid-cols-3 rounded-xl bg-slate-900 p-1">
        <TabsTrigger
          value="new"
          className="data-[state=active]:bg-emerald-500 data-[state=active]:text-slate-950"
        >
          New pairs
        </TabsTrigger>
        <TabsTrigger
          value="final"
          className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-950"
        >
          Final stretch
        </TabsTrigger>
        <TabsTrigger
          value="migrated"
          className="data-[state=active]:bg-sky-500 data-[state=active]:text-slate-950"
        >
          Migrated
        </TabsTrigger>
      </TabsList>

      <TabsContent value="new" className="mt-0">
        <TokenTable category="new" />
      </TabsContent>
      <TabsContent value="final" className="mt-0">
        <TokenTable category="final" />
      </TabsContent>
      <TabsContent value="migrated" className="mt-0">
        <TokenTable category="migrated" />
      </TabsContent>
    </Tabs>
  );
}
