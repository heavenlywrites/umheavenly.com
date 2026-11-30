# umheavenly.com

- `index.html` is the socials page, at **umheavenly.com**
- `byheavenly/index.html` is the book site, at **umheavenly.com/byheavenly**

All the photos are built into these two files, so there are no image folders to upload.

## Put it online with GitHub Pages

1. On GitHub, create a new **public** repository (for example `umheavenly`).
2. Click **Add file → Upload files** and drag in `index.html`, `CNAME`, `README.md` and the `byheavenly` folder. Click **Commit changes**.
   - Check that the repository now shows a `byheavenly` folder with `index.html` inside it. If the folder didn't come through, open it on GitHub with **Add file → Create new file**, type `byheavenly/index.html` as the name, and paste in that file's contents.
3. Go to **Settings → Pages**. Choose **Deploy from a branch**, pick **main** and **/(root)**, and click **Save**.
4. In **Settings → Pages**, type `umheavenly.com` under **Custom domain** and click **Save**.
5. Where you bought the domain, add these DNS records:
   - Four **A** records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - One **CNAME** record for `www` pointing to `YOUR-GITHUB-USERNAME.github.io`
6. Once the site loads at umheavenly.com, tick **Enforce HTTPS**.
