import { Lato, Mukta, Poppins } from "next/font/google";
import AppProvider from '@/contextApi/AppProvider';
import ReduxProvider from '@/redux/provider';
import { ToastContainer } from 'react-toastify';
import UseMousePointer from '@/utils/MouseCursorUtilis';
import { DirectionProvider } from '@/hooks/useDirection';
import type { Metadata } from "next";
import Script from "next/script";
import "./globals.scss";

// Load Inter from Google Fonts
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const mukta = Mukta({
  variable: "--font-mukta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "Ghana @ 70 Homecoming Concert",
  description: "The official JooMaJo Entertainment website for the Ghana @ 70 Homecoming Concert, celebrating Ghanaian independence, African music, and the voices that carry our story around the world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className={`${poppins.variable} ${mukta.variable} ${lato.variable}`}>
        <Script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
        />
        {/* Use the UseMousePointer component */}
          <UseMousePointer />
          <ReduxProvider>
            <AppProvider>
              <DirectionProvider>
              {children}
              </DirectionProvider>
            </AppProvider>
            <ToastContainer
              position="top-left"
              autoClose={1000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
            />
          </ReduxProvider>
      </body>
    </html>
  );
}
