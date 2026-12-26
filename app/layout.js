import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/lib/providers";
import { Toaster } from "sonner";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export const metadata = {
  title: "Hillside Shipping Services | Shipping, Print, Notary & 3PL Logistics",
  description:
    "Authorized FedEx, UPS & DHL Shipping, Packing & Mailing Supplies, Passport & Online Notary Services, Design, Printing, Custom Apparel, and 3PL Warehouse Support.",
  icons: {
    icon: "/metaLogo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning={true}
        className={`${jakartaSans.variable} ${jetbrainsMono.variable} antialiased font-sans bg-white text-slate-900`}
      >
        <Providers>
          {children}
          <Toaster position="top-right" richColors closeButton duration={1000} />
        </Providers>
      </body>
    </html>
  );
}
