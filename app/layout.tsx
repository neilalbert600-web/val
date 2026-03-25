import type { Metadata } from "next";
import { inject } from "@vercel/analytics";

inject();

export const metadata: Metadata = {
  title: "My App",
  description: "My site",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
