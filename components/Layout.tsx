"use client";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import Header from "./Header";
import { AppSidebar } from "./AppSidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        {/* Sidebar */}
        <AppSidebar />

        {/* Main content */}
        <div className="flex-1 flex flex-col">
          {/* Bouton pour ouvrir/fermer le sidebar */}
           <SidebarTrigger className="p-4" />
          <div className="px-6 py-6">
            <Header />
          </div>
          {/* Contenu principal */}
          <main className="border-b border-border-color px-6 py-6">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
