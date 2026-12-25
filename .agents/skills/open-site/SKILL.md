---
name: open-site
description: Turn the sample app launch site into the owner's own. Fits the app name, intro, phone screens, launch date, price, questions, contact, privacy manager, colors, tab title and share image to their app, connects database and storage, copies the content and photos, prepares the admin and switches the site to receive real launch-alert sign-ups. Use when the user sends the setup message with their app details, asks to fit the site to their app, connect a database or storage, edit the site in the admin, receive real sign-ups, add store links or badges after launch, or asks why the admin is closed or a sign-up did not arrive.
---

# Open the launch site

The tables, migration and admin already exist; only the database and storage are not
connected. What visitors see now is a sample from `src/lib/sample-site`, and a sign-up stays
in the visitor's own browser. This skill makes that sample the owner's app, then moves it into
the database so they edit it in the admin.

Run it from start to finish.

- The setup message with app details, or "우리 앱에 맞게 바꿔 줘": fit the site first
  (steps 1 to 3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.
- The app is out: only the store links. Follow `docs/stores.md`.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:site` says the stored content was kept (safe to rerun) |
| Live | `list_envs` has `NEXT_PUBLIC_SITE_MODE=live` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and
   `src/lib/sample-site/content.ts`. Note what is filled in, what is blank and what still
   says 포켓데이, Pocket Day, example.com or ○○○. If the site is already live, change it in
   the admin instead of the sample files and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need: the blank lines,
   the name to print on the pocket label (up to 16 letters), the last day to take sign-ups,
   the day sign-ups are deleted (suggest two months after launch), and the admin email and
   password (step 9). Do not ask again for what was given. If they say to decide or leave
   something open, turn that section off or keep the placeholder and list it at the end. Keep
   working on what is already known.
3. **Fit the site.** Change every place in the table below, then open it at 1440px and 390px,
   write one line on the phone and send one sign-up.
   `grep -rnE "포켓데이|Pocket Day|example\.com" src/lib docs/brand` must find nothing.
4. **Say what will happen.** A database and a public photo storage will be created, the
   content copied in, and the site switched to receive real sign-ups at the end. The setup
   message or a request to connect is the approval for the remaining steps, migration
   included: go on without asking again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Call the Comwit MCP `setup_database`, then `setup_storage` with
   `"public": true`, and run every returned `nextSteps`. On `not_ready`, recheck
   `list_cloud_resources` at the interval it returns. Keep the existing `schema.ts`,
   `src/server/db/index.ts`, `src/server/storage/index.ts` and `src/lib/image.ts`.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the content.** Run `pnpm seed:site`. It uploads the photos in two sizes and saves
   the content. It never overwrites content that is already stored.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SITE_MODE=live`, a long random `ADMIN_AUTH_SECRET` if missing (changing it
   signs everyone out), and the admin path. `pnpm admin:path` writes the path to `.env`;
   register the same `NEXT_PUBLIC_ADMIN_BASE_PATH` in `upsert_envs`. Also register the live
   address as `SITE_URL` in `upsert_envs` if it is missing or the domain changed.
9. **Admin account.** The owner chooses the login email and password. Put them in `.env` as
   `ADMIN_INITIAL_EMAIL` and `ADMIN_INITIAL_PASSWORD` and run `pnpm admin:create`, which
   removes both lines. Follow `src/services/admin/.ai.md`; never invent or show them.
10. **Check, then publish.** Locally compare the site with what you checked in step 3 (or the
    sample). Send one test sign-up, change it, find it in the admin, then cancel it. Run
    `pnpm run validate` and `pnpm test`, commit, push, publish and open the live site. Tell
    the owner two things: read the privacy policy once and correct what differs from how they
    work, and on launch day download the list and send the mail themselves.

## What to change for the app

Use only what they gave. Never invent download counts, ratings, awards, press names, prices or
features; turn the part off or leave the placeholder and list it at the end.

| What | Where |
| --- | --- |
| App name, name on the label, first-screen intro | `app`, `hero.title` in `src/lib/sample-site/content.ts`. Two short lines read best. |
| Launch date, price | `launch`. The first screen and the sign-up slip follow the date. |
| Store links | `launch.ios`, `launch.android`. Leave the address empty until the app is out. |
| The three screens inside the phone | `src/services/app/page/home/phone/`. Rebuild them as real, pressable elements from the owner's screens, not as pictures. Keep the three names in `screens` (`stage/use-beat.ts`) or change them with `copy.ts` `app.tabs` and `demo` in the content. Keep one thing the visitor can really do, store it only in the browser, and keep the page's own text size at 16px or more in input fields. |
| Words beside the phone and sample lines | `demo` |
| When people use it | `moments` (time, place, line, 4:5 photo), `seasons` (3:4 photo). Turn a section off if it does not fit the app. |
| Questions | `faq` |
| Sign-up text, last day, deletion day | `notify`. `until` on or before the launch date, `deleteAfter` after it. |
| Company, contact email, privacy manager | `contact`. `/privacy` uses them. |
| Title, description and photo in search and messengers | `share`, `src/lib/seo/site-config.ts`, `docs/brand/og.html` then `node scripts/brand.mjs` |
| Icons | `docs/brand/icon.html` then `node scripts/brand.mjs`, or `pnpm brand:icons <square picture>` with their own icon |
| Pocket photos | Replace both files in `public/site/`, then fit `src/lib/sample-site/scene.ts` and check with `node scripts/scene-check.mjs`. A different place to put the phone (a bag, a drawer) works the same way: it needs a straight opening edge. |
| Other photos | Run `node scripts/photos.mjs <folder>` and put the printed sizes in `content.ts`. Without photos, keep the samples and say which ones to replace. |
| Colors | The `:root` block in `src/app/globals.css`, the same background in `src/app/manifest.ts` and `themeColor` in `src/app/layout.tsx`. Keep text contrast at 4.5:1 or more. |
| Section names, words in the phone, consent | `src/lib/site/copy.ts` |
