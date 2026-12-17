// Run before any visible child. Keep the original finish key for pre-3.0 installations.
window.DatumAppearance = (() => {
  const root = document.body;
  const pref = document.currentScript.dataset.preference;
  const css = getComputedStyle(root);
  const value = name => css.getPropertyValue('--dt-' + name).trim();
  function setting(field, key, allowed, fallback) {
    let saved;
    if (key) {
      try { saved = localStorage.getItem(key); } catch {}
    }
    root.dataset[field] = allowed.includes(saved) ? saved : fallback;
    return name => {
      if (!allowed.includes(name)) return;
      root.dataset[field] = name;
      if (key) {
        try { localStorage.setItem(key, name); } catch {}
      }
    };
  }
  return {
    get current() { return root.dataset.theme; },
    get tint() { return root.dataset.tint; },
    choose: setting('theme', pref, ['steel', 'aluminum'], value('default-finish')),
    chooseTint: setting('tint', pref && pref + '.tint', value('tints').split(' '), value('default-tint'))
  };
})();
