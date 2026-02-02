import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { MobileNav } from "./MobileNav";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-[100dvh] w-full bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-[100dvh] min-w-0">
        <Header />
        <main className="flex-1 p-3 sm:p-4 md:p-6 pb-20 md:pb-6 overflow-x-auto">
          {children}
        </main>
        <MobileNav />
      </div>
    </div>
  );
}
