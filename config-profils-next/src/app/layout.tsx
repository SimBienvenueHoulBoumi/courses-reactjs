import type { ReactNode } from "react";
import { publicConfig } from "@/lib/publicConfig";

export const metadata = { title: publicConfig.appName };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
