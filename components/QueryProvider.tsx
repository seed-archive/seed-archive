"use client";

import type { PropsWithChildren } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// The archive's one way to hold server state in the browser (the `react` rule,
// Server data): every site provides one module-level QueryClient at the top of
// its tree, above anything that asks the server.
const queryClient = new QueryClient();

export function QueryProvider({ children }: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
