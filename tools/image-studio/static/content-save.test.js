import { describe, expect, it, vi } from "vitest";
import { createContentSaveCoordinator } from "./content-save.js";

const fixture = () => {
  const state = {
    activeContentId: "lindy/a", editingContext: 1,
    content: { name: "Submitted" }, originalContent: '{"name":"Original"}',
    contentRevision: "r1", contentIssues: []
  };
  let resolve, reject;
  const persist = vi.fn(() => new Promise((yes, no) => { resolve = yes; reject = no; }));
  const saves = createContentSaveCoordinator(state, persist);
  return { state, persist, saves, resolve: (value) => resolve(value), reject: (error) => reject(error) };
};
const saved = { content: { name: "Submitted" }, revision: "r2" };

describe("content saves", () => {
  it("preserves typing during save as dirty and uses the new revision on the next save", async () => {
    const f = fixture();
    const pending = f.saves.save();
    f.state.content.name = "Newer typing";
    expect(f.persist.mock.calls[0][0].content.name).toBe("Submitted");
    f.resolve(saved);
    expect(await pending).toMatchObject({ applied: true, unchanged: false });
    expect(f.state.content.name).toBe("Newer typing");
    expect(f.state.originalContent).toBe(JSON.stringify(saved.content));
    const next = f.saves.save();
    expect(f.persist.mock.calls[1][0].revision).toBe("r2");
    f.resolve({ content: f.state.content, revision: "r3" });
    await next;
  });

  it("accepts server normalization when there are no newer edits", async () => {
    const f = fixture();
    const pending = f.saves.save();
    f.resolve({ content: { name: "Normalized" }, revision: "r2" });
    expect(await pending).toMatchObject({ applied: true, unchanged: true });
    expect(JSON.stringify(f.state.content)).toBe(f.state.originalContent);
    expect(f.saves.isSaving()).toBe(false);
  });

  it.each(["lindy/b", "lindy/a"])("ignores responses after switching editing context to %s", async (id) => {
    const f = fixture();
    const pending = f.saves.save();
    Object.assign(f.state, { activeContentId: id, editingContext: 2, content: { name: "Other draft" }, contentRevision: "other" });
    const before = JSON.stringify(f.state);
    f.resolve(saved);
    expect(await pending).toEqual({ id: "lindy/a", applied: false });
    expect(JSON.stringify(f.state)).toBe(before);
  });

  it("prevents overlapping submissions even if fields change", async () => {
    const f = fixture();
    const pending = f.saves.save();
    f.state.content.name = "Edit";
    expect(f.saves.isSaving()).toBe(true);
    expect(await f.saves.save()).toBeNull();
    expect(f.persist).toHaveBeenCalledTimes(1);
    f.resolve(saved);
    await pending;
  });

  it("keeps the draft and revision after conflicts and permits retry", async () => {
    const f = fixture();
    const before = JSON.stringify(f.state);
    const pending = f.saves.save();
    const error = { status: 409, message: "Conflict" };
    f.reject(error);
    expect(await pending).toMatchObject({ applied: true, error });
    expect(JSON.stringify(f.state)).toBe(before);
    expect(f.saves.isSaving()).toBe(false);
  });
});
