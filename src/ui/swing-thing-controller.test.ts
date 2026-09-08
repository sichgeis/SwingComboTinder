import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { BuildChoice } from "../domain/move";
import type { Session } from "../domain/session";
import { LocalSessionStore, SESSION_STORAGE_KEY } from "../infrastructure/local-session-store";
import { SwingThingController } from "./swing-thing-controller";

// Exercise the real controller transitions against a minimal presentation surface.
interface ControllerActions {
  session: Session;
  startDeck(fresh: boolean): void;
  decide(action: BuildChoice): void;
  resetToWelcome(): void;
  toggleLanguage(): void;
  showMode(mode: "build" | "browse"): void;
  browse(direction: "previous" | "next"): void;
}

const element = () => ({
  hidden: false, open: false, style: {}, className: "", innerHTML: "", textContent: "",
  classList: { add: vi.fn(), remove: vi.fn(), toggle: vi.fn() },
  setAttribute: vi.fn(), close: vi.fn(), scrollTo: vi.fn(), querySelector: () => null
});

const fixture = () => {
  const elements = new Map<string, ReturnType<typeof element>>();
  const query = (selector: string) => {
    if (!elements.has(selector)) elements.set(selector, element());
    return elements.get(selector)!;
  };
  vi.stubGlobal("document", {
    querySelector: query,
    querySelectorAll: () => [],
    documentElement: { lang: "de" },
    body: element()
  });
  const values = new Map<string, string>();
  const store = new LocalSessionStore({ getItem: (key) => values.get(key) ?? null, setItem: (key, value) => { values.set(key, value); } });
  const app = new SwingThingController(store) as unknown as ControllerActions;
  app.startDeck(false);
  return { app, query, persisted: () => JSON.parse(values.get(SESSION_STORAGE_KEY) ?? "{}") as Session };
};

describe("controller action lifetime", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("window", { setTimeout, clearTimeout, scrollTo: vi.fn() });
    vi.stubGlobal("navigator", { vibrate: vi.fn() });
  });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

  it("records a decision immediately and does not replay it after reset", () => {
    const { app, persisted } = fixture();
    app.decide("pass");
    expect(persisted().history).toHaveLength(1);
    app.resetToWelcome();
    vi.runAllTimers();
    expect(persisted().history).toEqual([]);
    expect(app.session.choices).toEqual({});
  });

  it("ignores rapid duplicate actions but allows a decision in the new session", () => {
    const { app, persisted } = fixture();
    app.decide("pass");
    app.decide("star");
    expect(persisted().history).toHaveLength(1);
    app.resetToWelcome();
    app.startDeck(false);
    app.decide("keep");
    vi.runAllTimers();
    expect(persisted().history.map(({ action }) => action)).toEqual(["keep"]);
  });

  it("preserves decisions through language rerender without a stale timer advancing again", () => {
    const { app, persisted } = fixture();
    app.decide("keep");
    app.toggleLanguage();
    app.decide("star");
    vi.runAllTimers();
    expect(persisted().history.map(({ action }) => action)).toEqual(["keep", "star"]);
    expect(app.session.index).toBe(2);
  });

  it("shows the updated Browse deck immediately when switching during a Build animation", () => {
    const { app, query } = fixture();
    app.decide("pass");
    app.showMode("browse");
    const before = query("#browseCard").innerHTML;
    expect(before).not.toBe("");
    vi.runAllTimers();
    expect(query("#browseCard").innerHTML).toBe(before);
    expect(query("#deckView").hidden).toBe(true);
  });

  it("does not apply old Browse navigation after reset or a mode switch", () => {
    const { app, query } = fixture();
    app.showMode("browse");
    app.browse("next");
    app.resetToWelcome();
    const afterReset = query("#browseCardCount").textContent;
    vi.runAllTimers();
    expect(query("#browseCardCount").textContent).toBe(afterReset);
    app.browse("next");
    app.showMode("build");
    vi.runAllTimers();
    expect(query("#browseView").hidden).toBe(true);
  });
});
