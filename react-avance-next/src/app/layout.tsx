import type { ReactNode } from "react";

export const metadata = { title: "react-avance-next" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
