// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Modal } from "@/components/Modal";

afterEach(() => cleanup());

describe("Modal (createPortal)", () => {
  it("rend la fenêtre directement dans document.body", () => {
    render(
      <div data-testid="parent">
        <Modal open title="Test" onClose={() => {}}>
          <p>Contenu</p>
        </Modal>
      </div>,
    );

    const dialog = screen.getByRole("dialog", { name: "Test" });
    expect(dialog.parentElement).toBe(document.body);
    expect(screen.getByTestId("parent").contains(dialog)).toBe(false);
  });

  it("ferme avec la touche Échap", () => {
    const onClose = vi.fn();
    render(
      <Modal open title="Test" onClose={onClose}>
        <p>Contenu</p>
      </Modal>,
    );

    fireEvent.keyDown(document, { key: "Escape" });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("n'affiche rien quand elle est fermée", () => {
    render(
      <Modal open={false} title="Caché" onClose={() => {}}>
        <p>Contenu</p>
      </Modal>,
    );
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
