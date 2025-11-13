import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Padma Yamapuram | Full Stack Java Developer",
  description:
    "Portfolio of Padma Yamapuram – Full Stack Java Developer specializing in Java, Spring Boot, React, Microservices, AWS, and AI Integration.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
