"use client";

import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * createPortal : rend la modale directement dans <body>, hors de la hiérarchie du composant.
 * Elle échappe ainsi aux overflow: hidden et aux z-index des parents.
 */
export function Modal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  // Écouteur global, retiré au nettoyage : sans cela, chaque ouverture ajouterait un écouteur.
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={title}>
      <h2>{title}</h2>
      {children}
      <button type="button" onClick={onClose}>
        Fermer
      </button>
    </div>,
    document.body,
  );
}
