import { AppSidebar, AppSidebarTrigger } from "@/components/layout/app-sidebar";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="flex flex-col">
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 sm:pt-4">
             <AppSidebarTrigger />
             {/* Can add breadcrumbs or global search here */}
        </header>
        <main className="flex-1 p-4 sm:p-6 sm:pt-2">
            {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
