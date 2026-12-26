# Chalkboard

A quiet, typographic theme for [Zola](https://www.getzola.org) 0.19 and later, based on the Chalkboard design system.

## Configure

```toml
theme = "chalkboard"
title = "Your name"
compile_sass = true
build_search_index = true
taxonomies = [{ name = "tags", feed = true, paginate_by = 10 }]

[search]
index_format = "elasticlunr_json"

[markdown]
highlight_code = true
highlight_theme = "css"

[extra]
intro = "One or two sentences about you."
nav = [{ name = "Articles", path = "/" }, { name = "Index", path = "/archive/" }]
social = [{ name = "GitHub", url = "https://github.com/you" }]
```

The index page needs a `content/archive/_index.md` with `template = "archive.html"`. It lists everything in `content/posts/`.

## Write

- `description` in the front matter is the excerpt on list pages. Without it, the opening words are used.
- Use `##` for main sections. They fill the contents list.
- `####` is a note: a short line worth noticing.
- Put a quotation in `>` and end it with `<cite>Source</cite>`.

## Change the look

Colours, both modes, are in `sass/_tokens.scss`.

Inter and Geist Mono are bundled under the SIL Open Font License; see `static/fonts/`.
