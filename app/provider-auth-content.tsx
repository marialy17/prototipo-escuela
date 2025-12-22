'use client'

import { AppSidebar } from "@/components/app-sidebar";
import Footer from "@/components/footer";
import { SidebarInset } from "@/components/ui/sidebar";
import { SiteHeader } from "@/components/site-header";
import { UsuarioInfo } from "@/components/usuario-info";
import { NAVIGATION_QUERY_RESULT, SETTINGS_QUERY_RESULT } from "@/sanity.types";
import { useAuth } from "@clerk/nextjs";
import { ReactNode } from "react";
import { Toaster } from "sonner";

export function ProviderAuthContent({ children, navigation,
  settings, }: { children: ReactNode } & {
    navigation?: NAVIGATION_QUERY_RESULT;
    settings: SETTINGS_QUERY_RESULT;
  }) {
    const { isSignedIn } = useAuth();
    if (isSignedIn) {
        return (
            <>
                <AppSidebar navigation={navigation} settings={settings} />
                <SidebarInset className="min-h-screen overflow-hidden">
                    <SiteHeader />
                    <main className="flex flex-1 flex-col gap-4 p-4 overflow-auto">
                        <UsuarioInfo/>
                        {children}
                        <Toaster richColors />
                    </main>
                </SidebarInset>
            </>
        );
    } else {
        return (
            <div>
                <div className="flex flex-1 flex-col gap-4 p-4">
                    <SiteHeader />
                    {children}
                    <Toaster richColors />
                </div>
            </div>)
    }
}