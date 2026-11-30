import { Fredoka, Nunito } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";

const fredoka = Fredoka({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-fredoka",
  display: "swap",
});

const nunito = Nunito({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const faviconSvg =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' shape-rendering='crispEdges'%3E%3Crect x='5' y='0' width='6' height='2' fill='%23231924'/%3E%3Crect x='6' y='1' width='4' height='1' fill='%23ffea00'/%3E%3Crect x='1' y='2' width='14' height='10' fill='%23231924'/%3E%3Crect x='2' y='3' width='12' height='8' fill='%234cc9f0'/%3E%3Crect x='2' y='3' width='12' height='1' fill='%2372efdd'/%3E%3Crect x='3' y='4' width='10' height='6' fill='%23fff5c0'/%3E%3Crect x='5' y='5' width='2' height='2' fill='%23231924'/%3E%3Crect x='9' y='5' width='2' height='2' fill='%23231924'/%3E%3Crect x='4' y='7' width='1' height='1' fill='%23ff2a85'/%3E%3Crect x='11' y='7' width='1' height='1' fill='%23ff2a85'/%3E%3Crect x='6' y='8' width='4' height='1' fill='%23231924'/%3E%3Crect x='4' y='12' width='8' height='1' fill='%23231924'/%3E%3Crect x='2' y='13' width='12' height='3' fill='%23231924'/%3E%3Crect x='3' y='14' width='10' height='1' fill='%23ff9f1c'/%3E%3C/svg%3E";

export const metadata = {
  title: "STATPEL",
  description:
    "STATPEL: media pembelajaran Probabilitas dan Statistika dengan materi ringkas, simulasi interaktif, dan latihan soal mandiri.",
  icons: {
    icon: [{ url: faviconSvg, type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${fredoka.variable} ${nunito.variable}`}
    >
      <body className="intro-aktif" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
