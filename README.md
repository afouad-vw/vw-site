# VentureWeavers: new look preview

A static preview of the new VentureWeavers website and member app: the hyper-realistic complex, the four pillars plus VEaaS, and BLong as a product in Eureka. Nothing here touches the live site or the database.

## What's inside

- `index.html`: the website (ventureweavers.com), with the previous site's sections adapted to the new model: hero (the complex lifts into a 3D model with standing signs as you scroll), audiences, statement, Walk through the complex (camera moves over the complex), the four pillars (each building flies past and opens into its room), VEaaS (six elements orbit the rotunda, then scopes, BOTS, what you get), the platform (phones fan open), who it's for (sideways row), flagships (Open Floor, TVAC), who we are (Read more bios), closing and footer. Phones get the vertical complex image.
- `app.html`: the member app (app.ventureweavers.com). Home is the complex full screen with a sign on each building; slides for Outloud, TVS, BRICKR, Eureka, VEaaS and My space. Every icon opens its panel with the same sections as the current app. VEaaS has two buttons: Overview (tabs) and Request a meeting. Links like `app.html#s=tvs` open a space and `app.html#p=veaas/request` open a panel. Forms, waiting lists, Notify me, Save and Messages work as a demo; nothing is saved.
- `assets/`: images (WebP), brand files, product logos, fonts, `common.css`, `site.css`/`site.js` (website) and `app.css`/`app.js` (app).

Plain HTML, CSS and JavaScript: no build step, no outside requests (fonts, icons and smooth scrolling are bundled in `assets/`).

## Put it online with GitHub Pages

1. Create a new repository on GitHub, for example `vw-new-look` (it can be private if your plan allows Pages on private repos; otherwise public).
2. Upload everything in this folder (keep the `assets` folder as it is): **Add file › Upload files**, drag the files and the `assets` folder in, then **Commit changes**.
3. In the repository, go to **Settings › Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute, the site is at `https://<your-account>.github.io/vw-new-look/` (website) and `…/vw-new-look/app.html` (app).

## Or with Vercel

Import the repository in Vercel (**Add New › Project**), keep the defaults (no framework, no build command) and deploy. You get a `*.vercel.app` preview link.

## Notes

- Pages are marked `noindex`, so search engines won't list the preview.
- The app uses sample content. When you approve the look, it gets built into the real platform (Phase 20 plan), with live data, sign-in and the admin.
