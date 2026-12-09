# உதிரி

தமிழ்க் கவிதைகள் · Tamil poems

**வாசிக்க / Read:** <https://uthiri.github.io/>

இது என் தனிப்பட்ட கவிதைத் தொகுப்பு; பங்களிப்புகள் ஏற்கப்படுவதில்லை. This is a personal collection, and contributions aren't accepted.

## புதிய கவிதை / Adding a poem

Add a Markdown file to `_poems/`. The file name becomes the page's URL, so use Latin letters (`_poems/mazhai.md` → `/poems/mazhai/`).

```markdown
---
title: மழை
date: 2026-12-09
tags: [இயற்கை, நினைவு]
---

முதல் வரி
இரண்டாம் வரி

புதிய பத்தி

- உங்கள் பெயர்
```

Put each line of the poem on its own line, and leave a blank line between stanzas. Line breaks are kept as written, with or without two spaces at the end of a line. On a phone, a line too long for the screen wraps with an indent, so it still reads as one line.

To sign a poem, end it with a line of its own that starts with a dash, like `- உங்கள் பெயர்` above. It's shown smaller, as the signature.

The home page lists poems newest first, sorted by `date`, with each poem's first two lines.

`tags` is optional. Write tags as a list in square brackets, separated by commas, and spell each tag the same way every time. A poem's tags appear at the end of the poem. Every tag in use is listed on the home page and on `/tags/`, which groups the poems by tag.

### படம் / Image (optional)

Put the picture in `assets/images/` and add it to the front matter:

```yaml
image: /assets/images/mazhai.jpg
image_alt: ஜன்னல் கண்ணாடியில் மழைத்துளிகள்
image_credit: கல்யாணகண்ணன் படிவாசு
```

- `image`: the picture shows between the title and the poem, as a small thumbnail on the home page, and as the preview when the poem's link is shared (WhatsApp, X and others).
- `image_alt`: a short description of the picture, for readers who use screen readers.
- `image_credit` (optional): shown under the picture as "படம்: …".

Use a JPG or WebP about 1600 px wide and under 300 KB. The CC BY-NC-ND licence covers your poems; a picture by someone else stays under its own terms, so get permission and credit them.

## GitHub Pages

The site is built by GitHub Pages' built-in Jekyll, so no build workflow is needed. It lives in the repo `uthiri/uthiri.github.io`, owned by the free GitHub organization `uthiri`. That is what gives it the address `uthiri.github.io`. To turn it on once:

1. Push to `main` on `github.com/uthiri/uthiri.github.io`. The repo must be public on a free plan.
2. In **Settings → Pages → Build and deployment**, check that **Source** is *Deploy from a branch* and **Branch** is `main` with `/ (root)`.

Every push to `main` then republishes the site within a minute or two.

The site title, description and author name are set in `_config.yml`.

## உரிமம் / License

© 2026 கல்யாணகண்ணன் படிவாசு

இக்கவிதைகள் [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/) உரிமத்தின் கீழ் வெளியிடப்படுகின்றன: பெயர் குறிப்பிட்டு, வணிக நோக்கமின்றி, மாற்றமின்றிப் பகிரலாம்.

These poems are licensed under [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International](https://creativecommons.org/licenses/by-nc-nd/4.0/). You may share them with credit, for non-commercial purposes, and without changes. A translation counts as a change, so translating a poem needs permission. The full legal text is in [LICENSE](LICENSE).
