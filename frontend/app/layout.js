import "./tailwind-built.css";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { SlotGameProvider } from "@/context/SlotGameContext";
import Navbar from "@/components/Navbar";
import AutoSpinModal from "@/components/slot/AutoSpinModal";
import KYCModal from "@/components/slot/KYCModal";
import PaytableModal from "@/components/slot/PaytableModal";
import SignInPromptModal from "@/components/slot/SignInPromptModal";
import GamesHubModal from "@/components/slot/GamesHubModal";
import WalletModal from "@/components/slot/WalletModal";
import GameAdModal from "@/components/slot/GameAdModal";

export const metadata = {
  title: "365 Slots · Pawgame",
  description: "365 Slots arcade & card-spin gaming portal with live jackpots, QR deposits, and OTP login.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#09332f",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full dark overflow-x-hidden">
      <body className="min-h-full flex flex-col bg-[#09332f] font-sans text-slate-100 antialiased selection:bg-amber-400 selection:text-slate-950 overflow-x-hidden">
        <AuthProvider>
          <SlotGameProvider>
            <Navbar />
            <main className="flex-1 relative flex flex-col w-full overflow-x-hidden">
              {children}
            </main>

            <WalletModal />
            <GamesHubModal />
            <GameAdModal />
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
