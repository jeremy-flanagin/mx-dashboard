import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./ui/globals.css";

const soraSans = Sora({
      variable: "--font-sora-sans",
      subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "MX",
  description: "Created for Next.JS",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${soraSans.variable} antialiased`}
    >
        <body className="bg-[#34343C] text-[#FFFFFF]">
            {children}
        </body>
    </html>
  );
}
