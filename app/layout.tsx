import type React from "react";
import type { Metadata } from "next";
import "./globals.css";
import { ReduxProvider } from "@/components/providers/redux-provider";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "TaskManager - Dashboard",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans`}>
        <ReduxProvider>
          <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        </ReduxProvider>
      </body>
    </html>
  );
}
