import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StandupSense – Track Team Mood & Burnout from Standups",
  description: "Analyze daily standup messages to detect team sentiment, burnout signals, and productivity patterns. Built for engineering managers and team leads."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="18ff9818-418f-4d2a-b310-9d4e0c135b1f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
