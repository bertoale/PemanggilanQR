import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex-1">
          <header className="flex items-center p-4 border-b">
            <SidebarTrigger />
            <h1 className="ml-2 font-bold">Admin Dashboard</h1>
          </header>
          <main className="container p-4">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
