import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sakib Steel Limited",
  description: "Country's Trusted Steel Manufacturer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
