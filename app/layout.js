import { Chakra_Petch, Space_Grotesk } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";

const chakraPetch = Chakra_Petch({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-chakra-petch",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const faviconSvg =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' shape-rendering='crispEdges'%3E%3Crect x='6' y='0' width='4' height='2' fill='%23ffea00'/%3E%3Crect x='2' y='2' width='12' height='12' fill='%23231924'/%3E%3Crect x='3' y='3' width='10' height='10' fill='%234cc9f0'/%3E%3Crect x='4' y='5' width='8' height='7' fill='%23fff5c0'/%3E%3Crect x='5' y='7' width='2' height='2' fill='%23231924'/%3E%3Crect x='9' y='7' width='2' height='2' fill='%23231924'/%3E%3Crect x='7' y='9' width='2' height='1' fill='%23ff2a85'/%3E%3Crect x='4' y='14' width='8' height='2' fill='%23ff9f1c'/%3E%3C/svg%3E";

export const metadata = {
  title: "Stat Peluang OS",
  description:
    "Petualangan Probabilitas dan Statistika: materi ringkas, simulasi interaktif, dan latihan soal mandiri.",
  icons: {
    icon: [{ url: faviconSvg, type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${chakraPetch.variable} ${spaceGrotesk.variable}`}
    >
      <body className="intro-aktif" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
