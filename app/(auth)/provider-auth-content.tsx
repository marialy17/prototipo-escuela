"use client";

import { ReactNode } from "react";
import { ClerkProvider } from '@clerk/nextjs';
import { dark } from "@clerk/themes";
import { esMX } from "@clerk/localizations";
import { useTheme } from "next-themes";

export function ProviderSignInUp({ children }: { children: ReactNode }) {
    const { theme } = useTheme();

    return (
    <div className="[--header-height:calc(--spacing(14))]">
        <ClerkProvider
          localization={esMX}
          appearance={{
            baseTheme: theme === "dark" ? [dark] : theme === "system" ? [dark] : [],
            layout: {
              socialButtonsPlacement: 'bottom',
              logoPlacement: 'inside',
            },
          }}>
              {children}
        </ClerkProvider>
    </div>
  );
}
