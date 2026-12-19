import { Yeseva_One, Josefin_Sans } from "next/font/google";
import "./globals.css";

const yeseva = Yeseva_One({ weight: "400", subsets: ["latin"], variable: "--font-title" });
const josefin = Josefin_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: "Elodie O'Sullivan | Baseball Player",
  description: "Australian international baseball player. Highlight reels, baseball resume and contact details.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${yeseva.variable} ${josefin.variable}`}>
      <body>{children}</body>
    </html>
  );
}
