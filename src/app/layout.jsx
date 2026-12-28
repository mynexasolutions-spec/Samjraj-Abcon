import { Nunito } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-main" });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.samrajacservice.com"),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={nunito.variable}>
      <head>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-042R79092X" strategy="beforeInteractive" />
        <Script id="google-analytics" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-042R79092X');`}
        </Script>
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
