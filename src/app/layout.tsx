import type { Metadata } from "next";
// @ts-ignore
import "../styles/index.css";

export const metadata: Metadata = {
  title: "Satinali | El Fin Del Frizz",
  description: "Ingeniería textil de lujo. Protege tu cabello bajo el casco.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className="antialiased min-h-screen bg-carbono text-white font-sans">
        {children}
      </body>
    </html>
  );
}
