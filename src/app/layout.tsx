import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { env } from "@/shared/config/env";
import { AppHeader } from "@/widgets/app-header";

import "leaflet/dist/leaflet.css";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  description: "Production-ready frontend test project.",
  metadataBase: new URL(env.NEXT_PUBLIC_APP_URL),
  title: {
    default: "Front Test",
    template: "%s | Front Test",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { color: "#fafaf7", media: "(prefers-color-scheme: light)" },
    { color: "#171b24", media: "(prefers-color-scheme: dark)" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="h-full">
        <Providers>
          <div className="min-h-screen">
            <AppHeader />
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
