# Game Library Audit — July 2026

Live audit of every game integration in this fork. Method: direct HTTP checks
against each game's site and room-creation endpoint (the same calls
`connectToGame` makes), plus `X-Frame-Options` / `Content-Security-Policy`
header inspection for iframe compatibility. In-browser gameplay was not
exercised; "works" below means the site is up and the integration's room
creation succeeds end-to-end.

## Summary

**All 11 live integrations work.** Every create-room API responded correctly,
every site returned HTTP 200, and no site sends iframe-blocking headers.
Classification: everything is category **A** (fully integrated and working),
with Just One flagged **A (at risk)** due to fragile hosting.

| Game                                                                                          | Site                        | Create-room API                                   | Result                          | Class       |
| --------------------------------------------------------------------------------------------- | --------------------------- | ------------------------------------------------- | ------------------------------- | ----------- |
| Drawphone                                                                                     | drawphone.tannerkrewson.com | `POST /new` → `{gameCode}`                        | ✅ works                        | A           |
| Drawphone for Kids                                                                            | dpk.tannerkrewson.com       | `POST /new` → `{gameCode}`                        | ✅ works                        | A           |
| Spyfall (Tanner)                                                                              | spyfall.tannerkrewson.com   | `POST /new` → `{gameCode}`                        | ✅ works                        | A           |
| Snakeout                                                                                      | snakeout.tannerkrewson.com  | `POST /new` → `{gameCode}`                        | ✅ works                        | A           |
| Fishbowl                                                                                      | fishbowl-game.com           | GraphQL `newGame` mutation (onrender.com)         | ✅ works (cold starts possible) | A           |
| netgames.io ×7 (Avalon, Love Letter, Spyfall, Secret Hitler, Codewords, ONU Werewolf, Enigma) | netgames.io                 | `GET /games/:id/new` → 302 to room                | ✅ works                        | A           |
| outofcontext.party ×3 (Raconteur, Redacted, Hodgepodge)                                       | outofcontext.party          | `POST /api/v1/rocketcrab` → `{code}`              | ✅ works                        | A           |
| Secret Hitler (ducci)                                                                         | secret-hitler.com           | Netlify fn → `{gameCode}`                         | ✅ works                        | A           |
| werewolf-night.com                                                                            | werewolf-night.com          | `POST werewolf.uber.space/newRoom` → `{gameCode}` | ✅ works                        | A           |
| Longwave                                                                                      | longwave.web.app            | client-generated room id (no API needed)          | ✅ works                        | A           |
| QwiqWit                                                                                       | qwiqwit.com                 | `/autojoin/:id` (no API needed)                   | ✅ works                        | A           |
| Just One                                                                                      | just1.herokuapp.com         | client room URL `/room/:id`                       | ✅ works today                  | A (at risk) |

Already disabled upstream (config prefixed with `_`, not shown in library):
Protobowl, Set with Friends.

## Per-game notes

-   **Iframe compatibility:** none of the player-facing domains send
    `X-Frame-Options` or CSP `frame-ancestors`, so the existing iframe flow
    works for all of them.
-   **Name/host passing:** all iframe games receive the automatic
    `?rocketcrab=true&name=<name>&ishost=<bool>` params. Drawphone, Spyfall,
    Snakeout, Fishbowl (`hideshare` rename), netgames.io and outofcontext.party
    honor at least the name param, so players don't retype names.
-   **Return to party:** all category-A games run inside the iframe, so the
    rocketcrab chrome (menu → Exit to party) is always available. ✅
-   **Just One (at risk):** `just1.herokuapp.com` responds today, but Heroku
    hosting for hobby projects has a history of disappearing. If it dies, the
    game is open source and small — self-hosting is the fix. Keep enabled,
    re-check before game nights.
-   **Fishbowl:** the GraphQL backend is on Render's free tier; first launch of
    the evening may take ~30-60s to cold-start. The integration retries are
    handled by rocketcrab's error screen; acceptable.
-   **Secret Hitler (ducci):** room creation works via the Netlify function and
    players land in the same room via `?roomId=`. (The earlier assumption that
    this was a "homepage only" integration was wrong — it automates fully.)
-   **werewolf-night.com:** fully automated (`newRoom` API + `?roomId=` param);
    the site moderates the game itself, so no human moderator sits out. This is
    the Mafia/Werewolf answer for now.

## What this means for the roadmap

1. No existing game needs fixing or disabling today — the "integration fixes"
   work reduces to monitoring Just One and Fishbowl cold starts.
2. New games should be added at the highest practical integration level;
   games without room APIs enter as external-launcher games (direct link /
   room code / manual) using the capability model.
