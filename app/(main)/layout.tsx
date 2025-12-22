import Header from "@/components/header";
import Footer from "@/components/footer";
import { DisableDraftMode } from "@/components/disable-draft-mode";
import { VisualEditing } from "next-sanity/visual-editing";
import { draftMode } from "next/headers";
import { SanityLive } from "@/sanity/lib/live";

import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { fetchSanityNavigation, fetchSanitySettings } from "@/sanity/lib/fetch";
import { Providers } from "../providers";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navigation = await fetchSanityNavigation();
  const settings = await fetchSanitySettings();
  return (
    <>
      {/* <Header /> */}
      <Providers navigation={navigation} settings={settings}>
      
              {children} 
    </Providers>
      <SanityLive />
      {(await draftMode()).isEnabled && (
        <>
          <DisableDraftMode />
          <VisualEditing />
        </>
      )}
      <Footer />
    </>
  );
}
