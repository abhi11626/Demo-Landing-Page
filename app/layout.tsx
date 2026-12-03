import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abhishek | Product-minded web developer",
  description:
    "I design and build thoughtful digital products, from e-commerce experiences to dashboards and food discovery platforms.",
  metadataBase: new URL("https://portfolio-navy-theta-92.vercel.app"),
  openGraph: {
    title: "Abhishek | Product-minded web developer",
    description:
      "Thoughtful digital products, built with care and a clear focus on the people using them.",
    url: "https://portfolio-navy-theta-92.vercel.app",
    siteName: "Abhishek Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
