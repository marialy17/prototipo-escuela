"use client";

import { ReactNode } from "react";
import { ClerkProvider } from '@clerk/nextjs';
import { SidebarProvider } from "@/components/ui/sidebar";
import { SiteHeader } from "@/components/site-header";
import { ProviderAuthContent } from "./provider-auth-content";
import { NAVIGATION_QUERY_RESULT, SETTINGS_QUERY_RESULT } from "@/sanity.types";


export function Providers({ children, navigation,
  settings, }: { children: ReactNode } & {
    navigation?: NAVIGATION_QUERY_RESULT;
    settings: SETTINGS_QUERY_RESULT;
  }) {
  return (
    <div className="">
      <SidebarProvider
            style={
              {
                "--sidebar-width": "calc(var(--spacing) * 45)",
                "--header-height": "calc(var(--spacing) * 12)",
              } as React.CSSProperties
            }
          >
        <ClerkProvider>
            <ProviderAuthContent navigation={navigation} settings={settings}>
              {children}
            </ProviderAuthContent>
        </ClerkProvider>
      </SidebarProvider>
    </div>
  );
}
