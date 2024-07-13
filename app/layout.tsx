import type { Metadata } from "next";
import { Ubuntu_Mono } from "next/font/google";

import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/providers/theme-provider";

import Background from "@/components/background";

const um = Ubuntu_Mono({ weight: ["400", "700"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tanay Vaswani",
  description:
    "An AI Software Engineer passionate about AI, Backend, Mathematics & Ops.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn(um.className)}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          forcedTheme="light"
          disableTransitionOnChange
        >
          <Background isDark={false} />
          <div className="pt-16 pb-8 px-6 md:max-w-screen-lg md:mx-auto">
            {children}
          </div>
          {/* <Footer /> */}
        </ThemeProvider>
      </body>
    </html>
  );
}
