# SANJAYA 3D — portfolio

Static site, no build step. Plain HTML, CSS and JavaScript, so it runs on GitHub Pages as-is.

## Deploy on GitHub Pages

1. On GitHub, create a new **public** repository named `sanjaya3d.github.io`
   (a repo named `<username>.github.io` is served at `https://<username>.github.io`).
2. Upload everything in this folder to the repository root, so `index.html` sits at the top level.
3. Open **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**,
   branch `main`, folder `/ (root)`, then Save.
4. After a minute or two the site is live at `https://sanjaya3d.github.io`.

`.nojekyll` tells GitHub to serve the files exactly as they are.

## Before you go live (checklist)

- [ ] `js/videos.js`: when a new animation is ready, paste its link on the next "Coming soon" line (1 of 10 is in already)
- [x] `js/reviews-data.js`: your 84 real Fiverr reviews are in (the "Sample reviews" tag is gone)
- [ ] Live Mat-Baker downloads: add the two `.github` files and run the job once (see "Live Mat-Baker downloads" below). Until then the page shows the typed number, 2,391
- [ ] Site address: if your repo is not `sanjaya3d.github.io`, change the address in the `<head>` (see below)
- [ ] Optional: add an email to the contact section; swap `assets/og.jpg` for a still from your best animation
- [ ] Read all headings and descriptions once. Much of the wording is a first draft, so make it sound like you.

To try the site on your own computer, open a terminal in this folder and run `python3 -m http.server`,
then open http://localhost:8000. (Opening `index.html` by double-click also works, except the video player.)

## Structure

```
index.html        page markup (sections are added part by part)
css/style.css     design tokens + styles
js/main.js        nav, hero light, stat counters, process steps, tools ticker
js/hero3d.js      the interactive 3D cube in the hero
js/videos.js      YOUR VIDEO LIST: paste YouTube links here
js/work.js        builds the video grid + player
js/reviews-data.js YOUR FIVERR REVIEWS (84 real ones)
js/reviews.js     builds the three sliding review rows
js/matbaker-live.js swaps in the live Mat-Baker download count (falls back to the typed number)
.github/workflows/matbaker-downloads.yml   the scheduled job that copies the number from Blender Extensions
.github/scripts/update_matbaker_downloads.py what that job runs
(add-ons section is plain HTML in index.html, search for id="addons")
assets/           logo.png (your S3D logo, orange, transparent), favicon-32/192.png, apple-touch-icon.png,
                  mat-baker-preview.webp, lipi-preview.webp, lipi-icon.png,
                  og.jpg (the picture shown when the link is shared)
404.html          shown for pages that do not exist (it links back to "/")
robots.txt        lets search engines in
```

## Adding your product animations

`js/videos.js` holds 10 lines: your first animation (shown large) and 9 reserved lines that show as "Coming soon" tiles.
When the next animation is ready, open `js/videos.js`, find the next line with `url: ""`, paste the YouTube link between
the quotes and change the title. The tile becomes playable and the label above the grid ("1 live · 9 coming soon")
updates itself. Need more than 10? Copy any line and add it at the end. The "Watch more on YouTube" button in
`index.html` links to your channel.

To change a link, open `js/videos.js` and paste each YouTube link between the quotes after `url:`
(watch links, `youtu.be` links, Shorts links, or the bare video ID all work).
The first entry is shown large as the featured piece. Entries left empty show a "Coming soon" tile.
Thumbnails come from YouTube automatically; to use your own cover image, add `thumb: "assets/thumbs/01.jpg"`.

## Live Mat-Baker downloads

The download number in the Mat-Baker card follows the "Downloads" number on your Mat-Baker page on Blender Extensions.
A browser cannot read that page directly, and Blender's own listing has no download counts, so a small scheduled job does it:

1. Four times a day a GitHub Action reads robots.txt, then reads that one page, and saves the number in `matbaker.json` on a
   branch called `data`. It identifies itself, never reads the page if robots.txt says no, and refuses any number that is lower
   than the last one or jumps absurdly.
2. When a visitor scrolls near the card, the page reads that file and shows the number with "Updated 29 Nov" under it.
3. If anything fails (no file yet, GitHub unreachable, a strange value), the page keeps the number typed in `index.html`.

**Turn it on (once):**
1. Make sure these two files are in your repository, with these exact paths:
   `.github/workflows/matbaker-downloads.yml` and `.github/scripts/update_matbaker_downloads.py`.
   They are in this folder. If the upload page skips the hidden `.github` folder, use **Add file → Create new file**, type the
   path as the file name (typing `/` makes the folders) and paste the contents.
2. Open the **Actions** tab. If GitHub asks, click the green button to enable workflows.
3. Click **Update Mat-Baker downloads** on the left, then **Run workflow**, then the green **Run workflow** button.
4. After about 30 seconds open the finished run. A green tick plus a log line `found Downloads = ...` means it works, and a
   `data` branch now exists with `matbaker.json`. Reload your site to see the number.

**If the run is red**, read the log line that starts with `ERROR:`.
- "robots.txt does not allow this page": the Blender site asks automated tools not to read that page. The job stops by
  design. The site keeps the typed number, and you can update it by hand (the `EDIT` note in the Mat-Baker card), or delete the workflow file.
- "no 'Downloads <number>' found": the page layout is different from what the job expects. Send me the log lines that
  show the text around "download" and I will adjust it.
- "lower than" / "far above": the job refused a number that looked wrong. Nothing was saved.

Good to know: GitHub emails you when a scheduled run fails. GitHub also pauses scheduled jobs after 60 days without any
activity in the repository: if you see that, click **Enable workflow**. To switch the feature off, disable or delete the workflow.
If your repository is not called `sanjaya3d.github.io`, change the address in `data-live-src` in the Mat-Baker card of `index.html`.
Visitors' browsers only ask for the small file when they scroll near the card, send no referrer and no cookies.

## Adding your Fiverr reviews

`js/reviews-data.js` holds your 84 real Fiverr reviews, word for word, newest first. To add a new one, copy any
entry to the top of the list and change `name`, `rating` and `text`. Remove one by deleting its entry.
- **Repeat clients:** nothing to do. When the same name appears in more than one review, each of that name's
  reviews gets a "Repeat client" badge by itself (9 clients today, 51 reviews). To force it on or off for one
  review, add `repeat: true` or `repeat: false`.
- **No dates:** the page never shows how long ago a review was written, so none are stored.
- Ratings below 5 show as they are (4.7 fills 4.7 stars). A review in another language can have `lang: "it"`.
- You can fill in `summary` (for example rating `"5.0"`, count `"130"`) to show headline numbers; copy them from your
  Fiverr profile, because the list here may not be every review you have.
- If you ever add sample text again, give it `demo: true` and the "Sample reviews" tag returns.

## Editing the Blender add-ons section

It is plain HTML in `index.html` (search for `id="addons"`). Comments marked `EDIT:` show what to change:
the download count (the number appears in `data-count` and in the text) and the Drive-rig card when you are
ready to announce it. The pictures are `assets/mat-baker-preview.webp` and `assets/lipi-preview.webp`; replace
a file (same name) to change the picture. The "Featured on" chips link to the articles; add or remove a chip
by copying or deleting one `<a class="outlet ...">` line.

## Editing the process section

Plain HTML in `index.html` (search for `id="process"`). Each step is one `<li class="step">`: change the title and the sentence. To add or remove a step, copy or delete a whole `<li>`, renumber the "Step 0n" labels and the `--i` values, and change `repeat(4, ...)` in `.process__steps` (in `css/style.css`) to the new count. The orange fill-in as you scroll is done by `js/main.js`; with reduced motion or no JavaScript every step simply shows as done.

## Editing the team section

It is plain HTML in `index.html` (search for `id="team"`). Each role is one `<li class="role">` block: change the
title and the one-line text, copy a block to add a role, or delete one. No names or numbers are shown; if you
want to add team members later, tell me and I will add photos and names.

## Contact, footer and sharing

- Contact and footer are plain HTML at the bottom of `index.html` (search for `id="contact"`). The WhatsApp button
  (`https://wa.me/message/BRLC23NIBSHRM1`) appears in the nav, hero, services, contact and footer; Instagram,
  Facebook, TikTok and YouTube links are in the contact section and the footer. There is a
  commented-out email line there: add your address and remove the comment marks if you want one shown.
- **Site address:** the `<head>` assumes `https://sanjaya3d.github.io/` (a repo named `sanjaya3d.github.io`).
  If your address is different, search `index.html` for `sanjaya3d.github.io` and change all 5 places
  (canonical, og:url, og:image, twitter:image, and `url` in the JSON-LD block).
- `assets/og.jpg` is the 1200x630 picture shown when the link is shared. Replace it with a still from your best
  animation any time (same file name, same size).

## The 3D hero

`js/hero3d.js` uses Three.js, loaded from jsDelivr and pinned to version 0.149.0 (see the
`<script>` tags at the bottom of `index.html`). If the CDN or WebGL is unavailable, the hero
quietly stays static, so the page never breaks.

To host Three.js yourself instead, download
`https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js` into `js/vendor/three.min.js`
and change the `src` of that `<script>` tag to `js/vendor/three.min.js`.

The look is tuned from the `CONFIG` block at the top of `js/hero3d.js` (spin speed, how far the
cube turns toward the cursor, corner rounding, exposure, dust count).

## Editing

Colours, fonts and spacing live in the `:root` block at the top of `css/style.css`.
Change `--accent` to recolour the whole site.
