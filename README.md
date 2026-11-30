# umheavenly.com

Two pages:

- `index.html` is the socials page, at **umheavenly.com**
- `byheavenly/index.html` is the book site, at **umheavenly.com/byheavenly**

## Put it online with GitHub Pages

1. On GitHub, create a new **public** repository (for example `umheavenly`).
2. Click **Add file → Upload files**, then drag in everything inside this folder: `index.html`, `CNAME`, `.nojekyll`, `README.md` and the `img` and `byheavenly` folders. Click **Commit changes**.
   - `.nojekyll` is a hidden file. If you can't see it, it's fine to skip it.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, pick **main** and **/(root)**, and click **Save**.
4. Still in **Settings → Pages**, type `umheavenly.com` under **Custom domain** and click **Save**.
5. Where you bought the domain, add these DNS records:
   - Four **A** records for `@` pointing to:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - One **CNAME** record for `www` pointing to `YOUR-GITHUB-USERNAME.github.io`
6. Wait for DNS to update (from a few minutes up to a day), then tick **Enforce HTTPS** in Settings → Pages.

## Editing later

- Book titles, colours and prices live in the `BOOKS` list near the bottom of `byheavenly/index.html`.
- Social links are the four `<a class="ic" ...>` lines in `index.html`.
