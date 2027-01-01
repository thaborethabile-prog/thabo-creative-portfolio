import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./homepage-refinement.css";

export const metadata: Metadata = {
  title: "Thabo Raliile — Creative Portfolio",
  description:
    "The portfolio of Thabo Raliile — a multidisciplinary creative working across visual storytelling, brand design, digital experiences and 3D.",
  openGraph: {
    title: "Thabo Raliile — Creative Portfolio",
    description:
      "Ideas made visible. A multidisciplinary creative portfolio.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#10100f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
