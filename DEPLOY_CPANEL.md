# Deploy Hallmark Limited to cPanel

This project now builds as a static single-page app.

## Build

```bash
npm install
npm run build
```

The upload-ready folder is:

```text
cpanel-build
```

Upload the contents of `cpanel-build` into your cPanel site's document root, usually `public_html`.

## Important files

- `index.html` loads the React SPA.
- `assets/` contains the compiled CSS, JavaScript, and images.
- `.htaccess` routes direct visits like `/about` or `/solutions/ict` back to `index.html`.
- `sitemap.xml`, `robots.txt`, icons, manifests, and logo files are copied from `public/`.

## Notes

- You do not need Node.js on cPanel for the live site.
- Re-run `npm run build` after each code change and upload the new `cpanel-build` contents.

## Uploading a release

1. After `npm run build`, create the zip (this includes the hidden `.htaccess`):

   ```bash
   rm -f hallmark-cpanel-build.zip
   (cd cpanel-build && zip -r ../hallmark-cpanel-build.zip . -x "*.DS_Store")
   ```

2. In cPanel File Manager, turn on **Settings > Show Hidden Files** and download a backup of the current document root.
3. Upload `hallmark-cpanel-build.zip` to the document root and extract it there, overwriting existing files.
4. Delete the uploaded zip. Leave older files in `assets/` for a few weeks, because returning visitors may still have a cached page that needs them.
5. Check `/careers`, one vacancy page and `/about`, refreshing each one.

## Careers

- Vacancies are listed in `src/lib/vacancies.ts`. To add one, copy an entry, change its details, add its URL to `public/sitemap.xml`, then rebuild and upload.
- `deadline` is the last day applications are accepted. The vacancy closes at midnight at the end of that day, Malawi time, without a new upload. The check uses the visitor's device clock.
- To reopen or extend a vacancy, change its `deadline`, then rebuild and upload.
