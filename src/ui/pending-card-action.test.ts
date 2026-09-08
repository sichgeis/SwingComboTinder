import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PendingCardAction } from "./pending-card-action";

describe("pending card transitions", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("window", { setTimeout, clearTimeout });
  });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

  it("cancels a previous session's transition without blocking a new one", () => {
    const transition = new PendingCardAction();
    const old = vi.fn();
    const fresh = vi.fn();
    transition.schedule(270, old);
    transition.cancel();
    expect(transition.pending).toBe(false);
    transition.schedule(270, fresh);
    vi.runAllTimers();
    expect(old).not.toHaveBeenCalled();
    expect(fresh).toHaveBeenCalledOnce();
    expect(transition.pending).toBe(false);
  });
});
