// app/layout.tsx
import "./globals.css";
import React from "react";

export const metadata = {
  title: "Patient Directory",
  description: "Patient directory with table and card views",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
