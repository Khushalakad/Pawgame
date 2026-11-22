import "./tailwind-built.css";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "PAWGAME | The 3D Cyber Gaming Arena",
  description: "Play futuristic 3D games, level up your cyber feline squad, and compete on global leaderboards.",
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
          <Navbar />
          <main className="flex-1 relative flex flex-col w-full overflow-x-hidden">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
