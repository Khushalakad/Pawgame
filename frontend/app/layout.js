import "./tailwind-built.css";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { SlotGameProvider } from "@/context/SlotGameContext";
import Navbar from "@/components/Navbar";
import PaytableModal from "@/components/slot/PaytableModal";
import AutoSpinModal from "@/components/slot/AutoSpinModal";
import WalletModal from "@/components/slot/WalletModal";
import HistoryModal from "@/components/slot/HistoryModal";
import RoomsModal from "@/components/slot/RoomsModal";
import ResponsibleGamingModal from "@/components/slot/ResponsibleGamingModal";
import KYCModal from "@/components/slot/KYCModal";
import AdminDashboardModal from "@/components/slot/AdminDashboardModal";

export const metadata = {
  title: "SPIN ROYALE · Online Slot Game & Casino Arena",
  description: "Certified 3-reel slot game with 94.90% RTP, CSPRNG algorithm, instant wallet, and fair gaming math.",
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
      <body className="min-h-full flex flex-col bg-slate-950 font-sans text-slate-100 antialiased selection:bg-fuchsia-500 selection:text-white overflow-x-hidden">
        <AuthProvider>
          <SlotGameProvider>
            <Navbar />
            <main className="flex-1 relative flex flex-col w-full overflow-x-hidden">
              {children}
            </main>

            {/* Global Specification Modals */}
            <PaytableModal />
            <AutoSpinModal />
            <WalletModal />
            <HistoryModal />
            <RoomsModal />
            <ResponsibleGamingModal />
            <KYCModal />
            <AdminDashboardModal />
          </SlotGameProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
