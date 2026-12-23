# Global Eats Spinner

Spin the globe to pick a country, go eat its food, then log a review. Anyone can use it, and their picks and reviews stay in their own browser. Anyone can also start a group and get a code to send to friends; everyone with that code shares one list of reviews, one map and one leaderboard, separate from every other group.

Live site: https://countryfoods-github-io.vercel.app

## How it works

- `index.html`, `styles.css`, `script.js` — the site. No build step. Fonts are in `vendor/fonts/`.
- `api/restaurants.js` — restaurant suggestions near the visitor, for every country's cuisine at once. It asks OpenStreetMap (through an Overpass server) for the places to eat within 8 km, or 25 km where there are few, and matches them locally. The browser keeps the answer for a week. The location arrives rounded to about 1 km, in the request body, and is never stored or logged. `lib/cuisines.js` maps countries to cuisine terms (matched as whole words) and regional fallbacks, closest first; `lib/overpass.js` does the searching and matching. It avoids overpass-api.de, whose rules exclude websites.
- `data/restaurants.json` — the saved London list. Everyone starts on London, which always uses this list; it also covers people using their location in London when the map service is busy. Rebuild it every month or two with `node scripts/build-snapshot.js`.
- `data/towns.txt` — the list behind "type a town", loaded only when that box opens, so what people type never leaves their browser. From GeoNames (CC BY 4.0), built by `scripts/build-towns.js`.
- `api/picks.js` — each group's picked-but-unreviewed countries (Redis set).
- `globe.js` — the Explore globe: an orthographic projection drawn on a canvas with d3-geo (vendored in `vendor/`), using Natural Earth 110m shapes from `data/countries-110m.json` (`data/iso-numeric.json` maps its numeric ids to ISO codes). Handles the spin/ignite roll, zoom-to-country, drag/pinch/wheel and tap selection. Microstates without a shape are markers at their capital.
- `map.js` — the flat world map used on the Stats tab (inline SVG from the jsvectormap `world` path data, vendored as `vendor/world-map.js`), with zoom/pan.
- `api/reviews.js` — a Vercel serverless function that stores reviews in Redis so everyone in a group sees the same data.
- `api/group.js`, `lib/group.js` — creates groups, checks codes and hands out the cookie that `api/reviews.js` and `api/picks.js` require. The original (home) group's code is the `GROUP_CODE` variable; other codes are generated and kept in Redis. Limits: 10 wrong codes an hour per address and 100 overall, 5 new groups a day per address and 100 overall, 500 reviews per created group and 20,000 across all of them. The home group has no review limit.
- Pushing to `main` redeploys the site on Vercel automatically.

Joining the group asks before copying your own reviews and picks into the shared list. "Clear all" only empties the picked-but-unreviewed list; it never touches reviews.

Run the tests with `node --test`. They use a fake in-memory store, never the real one.

## One-time setup: connect shared storage

Until this is done the site still works, but nobody can join or start a group and everyone's reviews stay in their own browser.

1. Open the project on Vercel: https://vercel.com/zinho1/countryfoods-github-io
2. Go to the **Storage** tab → **Create Database** → pick **Upstash** (Serverless DB → Redis) → create it on the free plan.
   Use Upstash specifically, not the "Redis" (Redis Labs) option: the Redis Labs free tier is RAM-only with no persistence, so a restart would wipe every review.
3. When asked, **connect it to this project** (all environments). Vercel adds the `KV_REST_API_URL` and `KV_REST_API_TOKEN` environment variables for you.
4. Go to **Settings** → **Environment Variables** and add `GROUP_CODE`, set to the home group's code, for **Production** only (preview deployments share the live database, so leave them locked out). Never write the code in this repo, which is public. Changing it later signs the home group out until they enter the new one. Without it, no group works at all.
5. Go to **Deployments** → open the latest one → **Redeploy** (env vars only apply to new deployments).
6. Reload the site, press **Join or start a group** at the top and type the code. The pill should now say **"Shared with the group"**.

## API

The reviews and picks endpoints answer `401` without the group cookie.

| Method | Path | Body / query | Does |
| --- | --- | --- | --- |
| `GET` | `/api/group` | – | Whether this device is in a group, and its code if it was created on the site |
| `POST` | `/api/group` | `{ code }` | Join a group on this device |
| `POST` | `/api/group` | `{ create: true }` | Start a group; answers with its code |
| `DELETE` | `/api/group` | – | Leave the group on this device |
| `GET` | `/api/reviews` | – | List all reviews |
| `POST` | `/api/reviews` | review JSON | Add a review |
| `PUT` | `/api/reviews` | review JSON incl. `id` | Update a review |
| `DELETE` | `/api/reviews?id=…` | – | Delete a review |
| `GET` | `/api/picks` | – | List picked countries |
| `POST` | `/api/picks` | `{ country }` | Pick a country |
| `DELETE` | `/api/picks?country=…` | – | Unpick one (no query = clear all) |
| `POST` | `/api/restaurants` | `{ lat, lon }` | Restaurants near that spot, by country |

The overall score is recalculated on the server as `food × 0.6 + service × 0.3 + vibe × 0.1`.
