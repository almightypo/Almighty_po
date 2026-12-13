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
posts/toymaru/index.html                    Post 3 — "Toymaru, and the Bread I Bought Instead"
posts/a-misers-october/index.html           Post 4 — "A Miser's October, Itemised"
posts/gacha-trip-fukuoka/index.html          Post 5 — "Nineteen Gachas in Fukuoka, by Ferry" (a November 2025 trip, published a year on)
posts/teletubbies-popup-seoul/index.html     Post 6 — "Teletubbies at The Hyundai Seoul" (a November 2025 pop-up, written up a year on)
posts/han-chun-tang-choonsik/index.html      Post 7 — "Han Chun-tang: Choonsik in a Bathhouse Cap" (a November 2025 duty-free order, written up a year on)
posts/teletubbies-thankyou-mart/index.html   Post 8 — "Teletubbies for ¥390: Seven Things from Thank You Mart" (a December 2025 haul, written up a year on)
posts/three-karrot-trades/index.html         Post 9 — "3 Karrot Hunts on a Cold Saturday" (a December 2025 Karrot morning, written up a year on)
posts/daily-gacha-routine/index.html        Post 10 — "Ten Days of ₩1,000 ($0.70) Gachas" (a December 2025 capsule routine at Gukjeon, written up a year on)
assets/css/style.css                        all styling (colors live in :root at the top)
assets/js/main.js                           category filter, footer year
assets/images/space-molly-journey/          photos from the Naver post (7 files)
assets/images/lineup/                       lineup charts for Series 1–5 (series-5-full.jpg = all 16 Series 5 designs in one chart)
assets/images/wishlist/                     Series 5 wishlist cuts (burger-bunny, robotooty, teletubbies, tmnt)
assets/images/toymaru/                      photos from the Naver post "토이마루 구경 갔다" (8 files, full size)
assets/images/a-misers-october/             photos from the Naver post "10월 나의 덕질 기록" + official lineup charts (35 files)
assets/images/gacha-trip-fukuoka/           all 70 photos from the Naver post "가챠 여행 in 후쿠오카", full size, including the official lineup card of every series (15 lineups)
assets/images/teletubbies-popup-seoul/      all 21 photos from the Naver post "더 현대 텔레토비 팝업 다녀왔다" + 5 official images (MD list, spend-and-get gifts, mascot suits, MISSHA visuals) = 26 files
assets/images/han-chun-tang-choonsik/       all 14 unique photos from the Naver post "한춘탕 플로키 춘식이 득탬했따" (the 15th upload was a byte-identical duplicate) + the official Kakao Friends nine-character lineup (kakao-friends-lineup.png, transparent) = 15 files
assets/images/teletubbies-thankyou-mart/    all 39 photos from the Naver post "일본 땡큐마트에서 산 텔레토비 굿즈", full size, in the original order
assets/images/three-karrot-trades/          all 25 photos from the Naver post "자린고비 프로 당근러" + 4 official images (Nursery Friends 5747 full set, Baby Fun Hair Series all eight and the brown rabbit baby, Monchhichi × Hello Kitty all five) = 29 files
assets/images/daily-gacha-routine/           all 22 photos from the Naver post "매일가챠루틴 10일차 기록지" + 1 frame from the turntable video + 5 series lineups (Qualia Frog Rikishi 2, TOYS SPIRITS record player, Bandai Bread Thief clips, TAMA-KYU Kuroro, NIC Panty Rabbit) = 28 files
assets/images/site-thumbnail.jpg            home hero photo (1200×900) — the Sylvanian babies, Dec 2026
assets/images/og-cover.jpg                  link-preview cover (1200×630) behind og:image / twitter:image on the home page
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
| `posts/toymaru/index.html` | same as above |
| `posts/a-misers-october/index.html` | same as above |
| `posts/gacha-trip-fukuoka/index.html` | same as above |
| `posts/teletubbies-popup-seoul/index.html` | same as above |
| `posts/han-chun-tang-choonsik/index.html` | same as above |
| `posts/teletubbies-thankyou-mart/index.html` | same as above |
| `posts/three-karrot-trades/index.html` | same as above |
| `posts/daily-gacha-routine/index.html` | same as above |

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

## 💬 Comments & reactions (giscus)

Every post ends with a **Comments & reactions** card just above *Keep reading*. It is
[giscus](https://giscus.app), which keeps the threads as GitHub Discussions in this repository:
readers sign in with a free GitHub account to comment or add a ♥, and nothing is stored anywhere
else.

| Setting | Value |
|---|---|
| Repository | `almightypo/Almighty_po` — `data-repo-id="R_kgDOWO-57Q"` |
| Discussion category | `General` — `data-category-id="DIC_kwDOWO-57c4DNNCX"` |
| Mapping | `pathname` — one thread per post URL |
| Reactions (♥) | on — `data-reactions-enabled="1"` |
| Input position / theme / language | `top` / `light` / `en` |

Search for `COMMENTS & REACTIONS` in any `posts/*/index.html` to find the block:

```html
<section class="comments" aria-labelledby="comments-title">
  <h2 class="comments__label" id="comments-title">Comments &amp; reactions</h2>
  <p class="comments__lead">…</p>
  <div class="giscus">
    <script src="https://giscus.app/client.js"
            data-repo="almightypo/Almighty_po"
            data-repo-id="R_kgDOWO-57Q"
            data-category="General"
            data-category-id="DIC_kwDOWO-57c4DNNCX"
            data-mapping="pathname" …
            data-reactions-enabled="1"
            data-theme="light"
            data-lang="en"
            crossorigin="anonymous" async>
    </script>
  </div>
</section>
```

- **Reading and moderating:** <https://github.com/almightypo/Almighty_po/discussions> → *General*.
  Each thread is titled with its post path, and comments/reactions show up there.
- **A new post gets comments automatically** if you copy an existing `posts/…` folder (see below);
  the `pathname` mapping keeps every post on its own thread.
- **Discussions must stay enabled** (Settings → General → Features → Discussions). If they are
  turned off the widget shows a “discussion not found” message instead of the comment box.
- **If the repository is ever renamed** (see “Note on the URL”), re-generate both IDs at
  <https://giscus.app> and replace them in all posts — otherwise threads point at the old repo.

---

## 📈 Google Analytics 4 (GA4)

GA4 is **live on every page** with the Measurement ID **`G-EQ1R5E0JH7`** — one property covers the
whole site. Each page carries the standard `gtag.js` snippet in `<head>`, just under the stylesheet:

| File | GA4 tag |
|---|---|
| `index.html` | ✅ `G-EQ1R5E0JH7` |
| `404.html` | ✅ `G-EQ1R5E0JH7` |
| `posts/a-misers-october/index.html` | ✅ `G-EQ1R5E0JH7` |
| `posts/gacha-trip-fukuoka/index.html` | ✅ `G-EQ1R5E0JH7` |
| `posts/han-chun-tang-choonsik/index.html` | ✅ `G-EQ1R5E0JH7` |
| `posts/teletubbies-thankyou-mart/index.html` | ✅ `G-EQ1R5E0JH7` |
| `posts/three-karrot-trades/index.html` | ✅ `G-EQ1R5E0JH7` |
| `posts/daily-gacha-routine/index.html` | ✅ `G-EQ1R5E0JH7` |
| `posts/space-molly-journey/index.html` | ✅ `G-EQ1R5E0JH7` |
| `posts/space-molly-lineup-guide/index.html` | ✅ `G-EQ1R5E0JH7` |
| `posts/teletubbies-popup-seoul/index.html` | ✅ `G-EQ1R5E0JH7` |
| `posts/toymaru/index.html` | ✅ `G-EQ1R5E0JH7` |

The snippet used on every page:

```html
<!-- Google tag (gtag.js) — GA4 Measurement ID G-EQ1R5E0JH7 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-EQ1R5E0JH7"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-EQ1R5E0JH7');
</script>
```

Notes:

- One Measurement ID covers the whole site: use the same snippet on every page. A new post
  starts as a copy of an existing `posts/…` folder, so the tag comes along automatically — check
  with `grep -rl G-EQ1R5E0JH7 --include=*.html .` after adding a page.
- `404.html` is included so stray URLs get counted too. Delete that page's tag if you would rather not.
- To confirm it is working, open the live site and check `Reports → Realtime` in
  [GA4](https://analytics.google.com) — your own visit should appear within a minute.
- Moving to a new property later means replacing **every** `G-EQ1R5E0JH7` in all HTML files.
- GA4 sets cookies and sends data to Google. If you expect visitors from the EU/UK, add a consent
  banner.

---

## Adding a new post

1. Copy `posts/space-molly-journey/` to `posts/your-new-slug/`, and rewrite the text. The copy
   already carries the live GA4 tag (`G-EQ1R5E0JH7`), the AdSense slots and the giscus
   **Comments & reactions** block — keep that `<section>` (search for `COMMENTS & REACTIONS`) so
   the new post gets its own thread.
2. Put photos in `assets/images/your-new-slug/`.
3. In `index.html`, copy one `<article class="card" data-category="…">` block and change the
   image, title, excerpt, date and links. Allowed `data-category` values: `space-molly`,
   `sylvanian`, `chiikawa`, `korea-limited`, `haul`, `seoul-shops` — these match the filter chips
   (a new category also needs a chip in `#filters` and an `EMPTY_COPY` line in `assets/js/main.js`).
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
