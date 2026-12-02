// CodeX – Website: Prüfsumme kopieren und Jahreszahl im Fuß.
(() => {
  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const target = document.querySelector(button.dataset.copy);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent.trim());
        const label = button.textContent;
        button.textContent = "Kopiert";
        setTimeout(() => { button.textContent = label; }, 1800);
      } catch {
        window.getSelection()?.selectAllChildren(target);
      }
    });
  });
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = String(new Date().getFullYear()); });
})();
