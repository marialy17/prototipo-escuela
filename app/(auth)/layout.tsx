import { ThemeProvider } from "@/components/theme/theme-provider"
import type { Metadata } from "next";
import "../globals.css";
import { ProviderSignInUp } from "./provider-auth-content";
import { draftMode } from "next/headers";
import { DisableDraftMode } from "@/components/disable-draft-mode";
import { VisualEditing } from "next-sanity/visual-editing";
import { SanityLive } from "@/sanity/lib/live";

export const metadata: Metadata = {
  title: "Escuela Limón",
  description: "Sistema para gestionar una escuela",
  icons: {
    icon: "/favicon.ico",
  },
};

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isEnabled } = await draftMode();
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ProviderSignInUp>
            {children}
          </ProviderSignInUp>
        </ThemeProvider>
        {isEnabled && (
          <>
            <DisableDraftMode />
            <VisualEditing />
            <SanityLive />
          </>
        )}
      </body>
    </html>
  );
}