"use client";

import { useCallback, useState } from "react";
import { Modal } from "./Modal";

export function ModalDemo() {
  const [open, setOpen] = useState(false);
  // useCallback : onClose garde la même identité entre les rendus, ce qui évite de relancer
  // l'effet de Modal à chaque rendu du parent.
  const close = useCallback(() => setOpen(false), []);

  return (
    <div>
      <button type="button" onClick={() => setOpen(true)}>
        Ouvrir la fenêtre
      </button>
      <Modal open={open} title="Confirmation" onClose={close}>
        <p>Voulez-vous vraiment continuer ?</p>
      </Modal>
    </div>
  );
}
