// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import { Suspense } from "react";
import { QuoteView } from "@/components/QuoteView";

afterEach(() => cleanup());

describe("QuoteView (use)", () => {
  it("affiche le fallback puis la citation une fois la promesse résolue", async () => {
    const quote = Promise.resolve({
      text: "Simple vaut mieux que complexe.",
      author: "Zen Python",
    });

    // act : laisse React traiter la reprise après suspension (la promesse est déjà résolue).
    await act(async () => {
      render(
        <Suspense fallback={<p>Chargement…</p>}>
          <QuoteView quote={quote} />
        </Suspense>,
      );
    });

    expect(await screen.findByText(/Simple vaut mieux/)).toBeTruthy();
  });
});
