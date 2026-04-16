"use client";

import { ApolloProvider } from "@apollo/client";
import { apolloClient } from "@/lib/apollo-client";

/**
 * Client-side providers live here so the root layout can stay a Server Component.
 *
 * Apollo Client needs React context, which is a client-only concern — hence the
 * "use client" directive at the top of this file.
 *
 * HeroUI v3 does NOT require a Provider (unlike v2). If you need to add one
 * later (e.g. for a theme switcher), wrap the children inside this component.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return <ApolloProvider client={apolloClient}>{children}</ApolloProvider>;
}
