import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../../node_modules/react-image-gallery/styles/image-gallery.css";
import "./globals.css";

import Footer from "./_components/Footer/Footer";
import { Exo } from "next/font/google";
import { CartProvider } from "./_context/CartContext";
import { cookies } from "next/headers";
import NavbarWrapper from "./_components/NavbarWrapper/NavbarWrapper";
import { Toaster } from "react-hot-toast";
import TopBarWrapper from "./_components/TopBarWrapper/TopBarWrapper";
import { WishlistProvider } from "./_context/WishlistContext";
import { AuthProvider } from "./_context/AuthContext";
import FeaturesBar from "./_components/FeaturesBar/FeaturesBar";

const exo = Exo({
  subsets: ["latin"],
  variable: "--font-exo",
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FreshCart",
  description: "Ecommerce App",
  icons: {
    icon: "/favicone.jpeg",
  },
};
async function getWishlistCount() {
  const token = (await cookies()).get("token")?.value;

  if (!token) return 0;

  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
      headers: { token },
      cache: "no-store",
    });

    const data = await res.json();

    return data?.count || 0;
  } catch {
    return 0;
  }
}
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const userCookie = cookieStore.get("user")?.value;

  let user: {
    name?: string;
    email?: string;
  } | null = null;

  if (userCookie) {
    try {
      user = JSON.parse(userCookie);
    } catch {
      user = null;
    }
  }

  return (
    <html
      lang="en"
      className={`${exo.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="flex flex-col min-h-screen">
        <AuthProvider initialLoggedIn={!!token}>
          <WishlistProvider>
            <CartProvider>
              <Toaster position="top-center" />
              <TopBarWrapper />
              <NavbarWrapper />
              <main className="flex-1">{children}</main>
              <FeaturesBar />
              <Footer />
            </CartProvider>
          </WishlistProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
