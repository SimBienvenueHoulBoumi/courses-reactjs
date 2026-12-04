import type { ReactNode } from "react";
import { AuthProvider } from "@/hooks/AuthContext";

export const metadata = { title: "securite-jwt-next" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
