import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Everton Ceciliano - Designer & Developer",
  description:
    "As a passionate designer and frontend developer with 2 years of experience in the technology sector, I am dedicated to consistently delivering excellence to my clients. On my website, you will discover a portfolio showcasing projects I've had the privilege of working on, as well as an overview of the technology services I offer.",
  openGraph: {
    title: "Everton Ceciliano - Designer & Developer",
    description:
      "Front-end Engineer specializing in React, Next.js, and TypeScript. Building beautiful digital solutions.",
    type: "website",
    url: "https://evertonceciliano.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
