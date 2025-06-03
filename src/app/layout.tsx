import { Toaster } from "@/components/ui/sonner";
import ApolloClientProvider from "@/provider/ApolloProvider";
import TenantThemeProvider from "@/provider/TenantThemeProvider";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import NextTopLoader from "nextjs-toploader";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import "./globals.css";

const Satoshi = localFont({
  src: [
    {
      path: "../../public/fonts/Satoshi-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/Satoshi-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Satoshi-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Satoshi-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/Satoshi-Black.woff2",
      weight: "900",
      style: "normal",
    },
    {
      path: "../../public/fonts/Satoshi-LightItalic.woff2",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../public/fonts/Satoshi-Italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/fonts/Satoshi-MediumItalic.woff2",
      weight: "500",
      style: "italic",
    },
    {
      path: "../../public/fonts/Satoshi-BoldItalic.woff2",
      weight: "700",
      style: "italic",
    },
    {
      path: "../../public/fonts/Satoshi-BlackItalic.woff2",
      weight: "900",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-satoshi",
});

export const metadata: Metadata = {
  title: "Excelmind",
  description: "Excelmind LMS Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={Satoshi.variable}>
        <ApolloClientProvider>
          <NextTopLoader color="#094989" />
          <NuqsAdapter>
            <TenantThemeProvider>{children}</TenantThemeProvider>
          </NuqsAdapter>
          <Toaster
            duration={5000}
            position="top-right"
            closeButton
            toastOptions={{
              classNames: {
                error: "bg-red-500 text-white",
                success: "bg-[#094989] text-white",
                warning: "text-yellow-400",
                info: "bg-blue-400",
              },
            }}
          />
        </ApolloClientProvider>
        {/* <Script src="https://download.agora.io/edu-apaas/release/edu_sdk@2.9.40.bundle.js" strategy="lazyOnload"></Script>
        <Script src="https://download.agora.io/edu-apaas/release/edu_widget@2.9.40.bundle.js" strategy="lazyOnload"></Script> */}
        {/* <Script
          src="https://sdk.netless.link/white-web-sdk/2.15.16.js"
          strategy="lazyOnload"
          // onLoad={handleScriptLoad}
          // onError={() => console.log("error loading script")}
          id="white-web-sdk"
        /> */}
      </body>
    </html>
  );
}
