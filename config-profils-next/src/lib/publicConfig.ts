/**
 * Seules les variables préfixées NEXT_PUBLIC_ sont intégrées au JavaScript envoyé au navigateur.
 * Tout le reste (secrets, niveau de log…) reste sur le serveur.
 */
export const publicConfig = {
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? "Application",
};
