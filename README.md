# Laurentius the Profit: website

A plain HTML/CSS site. No build step and no backend.

## Fill in the blanks

Every blank has the word `TODO` in it. To see all of them, run this command in this folder:

```sh
grep -rn TODO --include='*.html' .
```

In the browser, placeholder text has a dashed amber outline. When you replace a placeholder, delete `class="todo"` (or the word `todo` from the class list) so the outline goes away.

### Links

| Placeholder | Where to get it |
|---|---|
| `TODO-PAYPAL-LINK` | PayPal Business > **Pay Links and Buttons** > create a link for the paperback. Set the price ($19.99), the shipping costs, and limit shipping to Germany and the US. Copy the link URL (not the embed code). |
| `TODO-PAYHIP-LINK` | Payhip > the ebook product > copy the product link (`https://payhip.com/b/...`). |

The contact email (`laurentius-the-profit@gmail.com`) is filled in on `info.html`, `impressum.html` and `privacy.html`.

The Substack, Bandcamp, Instagram, TikTok and YouTube links are already filled in (footer on every page). The two interviews and the short film are linked from `about.html`. If any of those change, update the footer in all six `.html` files and the buttons in `about.html`.

The footer is copied into every page. If you change a footer link, change it in all six `.html` files. A find-and-replace across the folder is fastest.

### Pausing paperback sales (when she is travelling)

The paperback buy button is controlled by one word in `stock.js`:

```js
window.PAPERBACK_IN_STOCK = true;   // true = on, false = paused
```

While it is `false`, the Pay button stays exactly where it is, at the same size, but turns
plain (muted border, muted text) with the label **Paperbacks paused**, and stops being a link.
The note under it changes to a short message (also in `stock.js`, as
`window.PAPERBACK_PAUSED_NOTE`). Nothing on the page moves, and the three shop buttons stay
aligned. The price stays visible. The ebook, the album and Substack are not affected.

To preview without committing anything, add `?paused` or `?instock` to the address:

- `index.html?paused` shows the paused state
- `index.html?instock` shows the normal state

This only affects your own browser tab.

To change it without a terminal, on github.com:

1. Open the repository, then open `stock.js`.
2. Click the pencil (edit) icon. On a phone it is in the "..." menu.
3. Change `true` to `false`, or back.
4. Scroll down, click **Commit changes**.

The live site updates within about a minute. Visitors whose browser has the old copy cached
may still see the old state for up to ~10 minutes (GitHub Pages cache).

If JavaScript is off or the file is broken, the Buy button stays visible — the site fails
open, not closed. So when she is away for a long time, it is worth checking the live page
once after committing.

### Text

- Product descriptions, the album title and the ebook formats: `index.html`.
- Bio: `about.html`, and the short version on `index.html`.
- Gallery captions: `gallery.html`.
- Shipping costs and times, refund policy, contact: `info.html`. The shipping costs must match the PayPal link settings.

### Pictures

Replace the files in `img/` and keep the same names. Then you don't need to change any HTML.

| File | Used for | Good size |
|---|---|---|
| `hero.jpg` | The big picture at the top of the home page | 2400 px wide, landscape |
| `book.jpg` | Paperback | 1200 × 1200, square |
| `ebook.jpg` | Ebook (it can be the same cover) | 1200 × 1200, square |
| `album.jpg` | Album cover | 1200 × 1200, square |
| `portrait.jpg` | About section and About page | 1200 × 1500, portrait |
| `icon.png` | The site icon (browser tab, phone home screen). This is the master file. | 1024 × 1024 or larger, square |

The current pictures are low-resolution crops from Instagram screenshots. They are only placeholders. Also update the `aria-label` text next to each picture. Screen readers read it out.

All site pictures live in `img/`. There is no `assets/` folder; it was merged into `img/`.

### Site icon

`img/icon.png` is the master icon. The browser tab and phone home screen icons are generated from it:

| File | Used for |
|---|---|
| `favicon.ico` (in the site root) | Browser tabs |
| `img/icon-16.png`, `img/icon-32.png` | Small tab/bookmark icons |
| `img/icon-180.png` | Apple touch icon (iPhone home screen) |
| `img/icon-192.png`, `img/icon-512.png` | Android home screen, via `site.webmanifest` |

If you replace `img/icon.png`, regenerate the rest (needs Python with Pillow):

```sh
python3 - <<'PY'
from PIL import Image
src = Image.open('img/icon.png').convert('RGB')
for s in (16, 32, 48, 64, 180, 192, 512):
    src.resize((s, s), Image.LANCZOS).save(f'img/icon-{s}.png', optimize=True)
src.resize((256, 256), Image.LANCZOS).save('favicon.ico', sizes=[(16,16),(32,32),(48,48),(64,64)])
PY
```

The `<link rel="icon">` and `apple-touch-icon` tags are already in the `<head>` of every page; they point at these files, so nothing else needs to change.

### Gallery photos

`gallery.html` shows a simple grid of photos. The pictures in it now are placeholders that reuse the covers above. To add a real photo:

1. Put the file in `img/`, for example `img/gallery-01.jpg`. 1600 px wide is plenty; the grid crops to a 4:3 shape.
2. Copy one `<figure>` block in `gallery.html` and change its `src`, `alt` text and caption.
3. Delete `class="todo"` from the caption when the text is real.

Delete a whole `<figure>` block to remove a photo. There is nothing else to update.

## Legal pages (Germany)

She sells from Germany, so the site needs these pages:

- **Impressum** (`impressum.html`). German law requires it for a site that sells things. Drafted in German with Lauren's name, address and email. Remaining checks: the § 19 UStG (Kleinunternehmer) line must actually apply to her, and a phone number is optional.
- **Datenschutzerklärung** / privacy policy (`privacy.html`). Drafted in German for the actual setup: GitHub Pages hosting, no cookies/analytics, localStorage only for the candle setting, local fonts, PayPal/Payhip/Bandcamp for purchases, external links only (no embeds). Review it whenever the shops or hosting change.
- **Widerrufsbelehrung** / right of withdrawal (the "Returns" part of `info.html`). Still a placeholder. EU buyers of physical goods can usually return them within 14 days. Generate this text with a tool such as e-recht24.de or datenschutz-generator.de.

These drafts are not legal advice. If sales pick up, have them checked by a lawyer or Steuerberaterin. `privacy.html` and `impressum.html` should be updated whenever the hosting, shops or personal data change.

The fonts are stored in `fonts/` on purpose. German courts have fined sites that load Google Fonts from Google's servers without consent. Don't add a Google Fonts `<link>`.

## The candle effect

`candle.js` controls it.

- Computer with a mouse: the page starts dark, and the cursor is a candle.
- Phone: the page starts with the lights on. The "Candle" button turns the effect on. Then the candle stays in the middle of the screen, and a finger held down carries it.
- The visitor's choice is saved for the next visit.

To test the phone version on a computer, add `?mobile` to the URL, for example `index.html?mobile`. If you tested the button before, clear the saved choice in the browser console with `localStorage.clear()`.

## See it locally

Open `index.html` in a browser, or run a local server in this folder:

```sh
python3 -m http.server 8000
```

Then go to http://localhost:8000.

## Put it online (GitHub Pages)

1. Put this folder in a GitHub repository (public, or a paid plan for private Pages).
2. Repo **Settings** > **Pages** > **Build and deployment**: Source **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site is online at `https://USERNAME.github.io/REPO/` within a minute or two.
4. **Custom domain**: still under **Settings** > **Pages**, enter `laurentis-the-profit.de` and save.
5. At the registrar (Porkbun), add the DNS records:
   - Four **A** records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Four **AAAA** records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - Optional: a **CNAME** for `www` pointing to `USERNAME.github.io`
6. GitHub issues a free HTTPS certificate automatically. Once the **Enforce HTTPS** checkbox becomes available (usually minutes, up to 24 hours), tick it.

GitHub creates a `CNAME` file in the repo when you set the custom domain; leave it in place. Cloudflare Pages also works, but the privacy policy names GitHub Pages as the host, so update that section if you switch.
