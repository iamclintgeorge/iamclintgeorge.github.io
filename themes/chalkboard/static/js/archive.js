class ArticleIndex {
  constructor(form) {
    this.form = form;
    this.input = form.querySelector("input");
    this.buttons = [...form.querySelectorAll("[data-tag]")];
    this.entries = [...document.querySelectorAll(".entry")];
    this.years = [...document.querySelectorAll(".year")];
    this.empty = document.querySelector(".empty");
    this.tag = "";
    form.hidden = false;
    this.listen();
    // The browser may restore text in the field after Back.
    if (this.input.value) this.loadSearch();
    this.render();
  }

  listen() {
    this.form.addEventListener("submit", (event) => event.preventDefault());
    this.input.addEventListener("focus", () => this.loadSearch());
    this.input.addEventListener("input", () => this.render());
    for (const button of this.buttons) {
      button.addEventListener("click", () => this.pickTag(button.dataset.tag));
    }
  }

  pickTag(tag) {
    this.tag = tag;
    for (const button of this.buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.tag === tag));
    }
    this.render();
  }

  render() {
    const query = this.input.value.trim().toLowerCase();
    const found = this.searchText(query);
    for (const entry of this.entries) {
      entry.hidden = !(this.hasTag(entry) && this.matches(entry, query, found));
    }
    for (const year of this.years) {
      year.hidden = !year.querySelector(".entry:not([hidden])");
    }
    const none = this.entries.every((entry) => entry.hidden);
    this.empty.textContent = none ? "No articles match. Try another word or choose All." : "";
  }

  hasTag(entry) {
    return !this.tag || entry.dataset.tags.split("|").includes(this.tag);
  }

  // Titles match on any part of a word; the full-text index only on word starts.
  matches(entry, query, found) {
    return !query || entry.textContent.toLowerCase().includes(query) || found.has(entry.dataset.url);
  }

  searchText(query) {
    if (!query || !this.search) return new Set();
    const options = { bool: "AND", expand: true, fields: { title: {}, body: {} } };
    return new Set(this.search.search(query, options).map((hit) => hit.ref));
  }

  // The index holds every article's text, so fetch it only when needed.
  async loadSearch() {
    if (this.loading) return;
    this.loading = true;
    try {
      const response = await fetch(this.form.dataset.index);
      if (!response.ok) throw new Error(`Search index: ${response.status}`);
      this.search = elasticlunr.Index.load(await response.json());
      this.render();
    } catch (error) {
      this.loading = false;
      console.error(error);
    }
  }
}

new ArticleIndex(document.querySelector(".filters"));
