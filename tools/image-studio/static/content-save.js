// One request at a time; the editing context changes whenever a figure is loaded.
export const createContentSaveCoordinator = (state, persist) => {
  let saving = false;

  return {
    isSaving: () => saving,
    async save() {
      if (saving || !state.content || !state.activeContentId) return null;
      saving = true;
      const id = state.activeContentId;
      const context = state.editingContext;
      const submitted = JSON.stringify(state.content);
      const isCurrent = () => state.activeContentId === id && state.editingContext === context;
      try {
        const saved = await persist({ id, revision: state.contentRevision, content: JSON.parse(submitted) });
        if (!isCurrent()) return { id, applied: false };
        const unchanged = JSON.stringify(state.content) === submitted;
        if (unchanged) state.content = saved.content;
        state.contentRevision = saved.revision;
        state.originalContent = JSON.stringify(saved.content);
        state.contentIssues = [];
        return { id, applied: true, unchanged };
      } catch (error) {
        return { id, applied: isCurrent(), error };
      } finally {
        saving = false;
      }
    }
  };
};
