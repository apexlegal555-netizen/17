import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { cn } from "@/lib/utils";

interface PageLayoutProps {
  children: ReactNode;
  mainClassName?: string;
  mainId?: string;
  pageClassName?: string;
}

export function PageLayout({
  children,
  mainClassName,
  mainId = "main-content",
  pageClassName,
}: PageLayoutProps) {
  return (
    <div
      className={cn(
        "min-h-screen bg-background selection:bg-primary selection:text-white flex flex-col",
        pageClassName,
      )}
    >
      <Navbar />
      <main id={mainId} className={cn("flex-grow", mainClassName)}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
