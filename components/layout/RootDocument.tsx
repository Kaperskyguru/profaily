import Script from "next/script";
import { Inter, Inter_Tight } from "next/font/google";

const text = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-text", display: "swap" });
const display = Inter_Tight({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-display", display: "swap" });

/** Google Analytics 4 and Microsoft Clarity, shared with the app so one visit is followed from here into it. */
const GA_ID = "G-GKN67498E9";
const CLARITY_ID = "10148h1c1nj";

export function RootDocument({ children, bodyClass }: { children: React.ReactNode; bodyClass?: string }) {
  return (
    <html lang="en" className={`${text.variable} ${display.variable}`}>
      <body className={bodyClass}>
        {children}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${CLARITY_ID}");`}
        </Script>
      </body>
    </html>
  );
}
