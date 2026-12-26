class ThemeToggle {
  constructor(button) {
    this.root = document.documentElement;
    button.hidden = false;
    button.addEventListener("click", () => this.toggle());
  }

  toggle() {
    const next = this.current() === "dark" ? "light" : "dark";
    this.root.dataset.theme = next;
    this.save(next);
  }

  // Follow the system until the reader picks a mode.
  current() {
    const system = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    return this.root.dataset.theme ?? system;
  }

  save(theme) {
    try {
      localStorage.setItem("pref-theme", theme);
    } catch {
      // Storage can be blocked; the choice then lasts for this page.
    }
  }
}

new ThemeToggle(document.querySelector(".theme-toggle"));
