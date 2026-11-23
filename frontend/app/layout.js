import "./tailwind-built.css";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { SlotGameProvider } from "@/context/SlotGameContext";
import Navbar from "@/components/Navbar";
import AutoSpinModal from "@/components/slot/AutoSpinModal";
import KYCModal from "@/components/slot/KYCModal";
import PaytableModal from "@/components/slot/PaytableModal";
import SignInPromptModal from "@/components/slot/SignInPromptModal";

export const metadata = {
  title: "SPIN ROYALE · 3-Reel Slot Game Tester",
  description: "Certified 3-reel slot game with 85%–94.90% RTP, continuous physical spinning, CSPRNG algorithm, and 18+ KYC compliance.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#020617",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full dark overflow-x-hidden">
      <body className="min-h-full flex flex-col bg-slate-950 font-sans text-slate-100 antialiased selection:bg-cyan-500 selection:text-slate-950 overflow-x-hidden">
        <AuthProvider>
          <SlotGameProvider>
            <Navbar />
            <main className="flex-1 relative flex flex-col w-full overflow-x-hidden">
              {children}
            </main>

            {/* Essential Modals: AutoSpin Settings, Paytable, 18+ KYC & Sign-In Prompt */}
            <AutoSpinModal />
            <KYCModal />
            <PaytableModal />
            <SignInPromptModal />
          </SlotGameProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
