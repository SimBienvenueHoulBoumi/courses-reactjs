import type { ReactNode } from "react";

export const metadata = { title: "capstone-next" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
