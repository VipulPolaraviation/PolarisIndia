import type { ReactNode } from "react";
import { FooterAuto } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Chatbot } from "@/components/layout/Chatbot";

/** Navbar + content + footer frame shared by every route. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-(--page)">
      <Navbar />
      {/* prev: <BackToHome /> was mounted here, above {children}. It now lives
          inside each hero instead — see BackToHome. */}
      <main className="flex-1">{children}</main>
      <FooterAuto />
      <Chatbot />
    </div>
  );
}
