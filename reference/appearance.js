// Load immediately inside the themed root, before its visible content.
// The default comes from generated tokens, even for offline file:// consumers.
window.DatumAppearance = (() => {
  const root = document.body;
  const key = document.currentScript.dataset.preference;
  const fallback = getComputedStyle(root).getPropertyValue('--dt-default-finish').trim();
  const valid = name => name === 'steel' || name === 'aluminum';
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  root.dataset.theme = valid(saved) ? saved : fallback;
  return {
    get current() { return root.dataset.theme; },
    choose(name) {
      if (!valid(name)) return;
      root.dataset.theme = name;
      try { localStorage.setItem(key, name); } catch {}
    }
  };
})();
