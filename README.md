# Almighty Po's Toybox

An English-language toy blog from Seoul, built as plain HTML/CSS and published with GitHub Pages.

**Live site:** https://almightypo.github.io/Almighty_po/
**Repository:** https://github.com/almightypo/Almighty_po

---

## Where everything lives

```
index.html                                  card-gallery home page (filters + cards)
posts/space-molly-journey/index.html        Post 1 — "Three Blind Boxes, Eleven Days"
posts/space-molly-lineup-guide/index.html   Post 2 — "MEGA SPACE MOLLY 100%: Series 1–5"
assets/css/style.css                        all styling (colors live in :root at the top)
assets/js/main.js                           category filter, footer year
assets/images/space-molly-journey/          photos from the Naver post (7 files)
assets/images/lineup/                       lineup charts for Series 1–5 (series-5-full.jpg = all 16 Series 5 designs in one chart)
assets/images/wishlist/                     Series 5 wishlist cuts (burger-bunny, robotooty, teletubbies, tmnt)
404.html  robots.txt  sitemap.xml  .nojekyll
```

---

## 💸 Money slots — where to paste your links and codes

### Ko-fi / Buy Me a Coffee

Search for `SUPPORT SLOT` in the HTML. There are **three** places:

| File | What to change |
|---|---|
| `index.html` | header "☕ Tip jar" link + footer "☕ Buy me a coffee" link |
| `posts/space-molly-journey/index.html` | header link, the `support-btn` block before the related post, footer link |
| `posts/space-molly-lineup-guide/index.html` | same as above |

Replace `https://ko-fi.com/` with your real page (e.g. `https://ko-fi.com/almightypo`). If you use Buy Me a Coffee
instead, replace the `support-btn--ghost` link too (`https://www.buymeacoffee.com/yourname`).

### Google AdSense

Search for `ADSENSE` in the HTML. There are **two slots per page**:

1. **HEAD slot** — in the `<head>` of `index.html` and both post pages. Paste:
   ```html
   <meta name="google-adsense-account" content="ca-pub-XXXXXXXXXXXXXXXX">
   <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
   ```
2. **IN-ARTICLE / FEED slot** — a ready-made comment block just above the support box on each post
   (and in the home page gallery). Paste the `<ins class="adsbygoogle" …>` unit plus its push script inside.

`ads.txt` is **not** included: AdSense gives you that file after approval. Add it at the repo root when you get it.

---

## Adding a new post

1. Copy `posts/space-molly-journey/` to `posts/your-new-slug/`, and rewrite the text.
2. Put photos in `assets/images/your-new-slug/`.
3. In `index.html`, copy one `<article class="card" data-category="…">` block and change the
   image, title, excerpt, date and links. Allowed `data-category` values: `space-molly`,
   `sylvanian`, `chiikawa`, `korea-limited` — these match the filter chips.
4. Every path inside a post page is relative (`../../assets/…`, `../other-post/`), which keeps
   the site working whether it lives at a root domain or a `/repo/` subpath.

---

## Note on the URL

The repository could not be renamed to `almightypo.github.io` with the connected GitHub
permission (the rename call returned HTTP 403), so the site is served as a **project page**:

> https://almightypo.github.io/Almighty_po/

All links and asset paths are relative, so if the repo is renamed later (GitHub → Settings →
rename to `almightypo.github.io`), the site will also work at `https://almightypo.github.io/`
with no code changes. Only two things would need updating: the `canonical` / `og:url` /
`og:image` absolute URLs in the `<head>` of each page, and `sitemap.xml`.
