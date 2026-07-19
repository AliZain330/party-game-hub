# Party Game Hub Consolidated Report

Report date: 2026-07-19. This report is derived from the repository state and
Git history, including the prior Party Game Hub feature commits.

## Current user flow

1. The host creates a party and gets a four-character party code, QR code, and
   copyable invite link.
2. Players scan the QR code or open the invite link, then join the persistent
   party with their names.
3. The host uses Browse Games to search, browse a category, open Featured,
   select a favourite, or pick a player-count-aware random game.
4. For **Instant** games, the hub creates the shared session and opens it in
   the hub. For other games, it presents a shared Game Ready screen with the
   relevant direct link and/or room code.
5. The host ends the game to return everyone to the same party and launches
   the next game. Reconnecting clients retain their party identity and the
   original host reclaims hosting when they return.

## Game catalog

`—` means that the metadata is not recorded in the current config; it is not a
negative claim. For integration steps: **Instant** means select and start;
**1 Tap** means host creates a room and pastes its invite link; **Room Code**
means host creates a room and enters its code; **Host Setup** means follow the
provider's setup instructions.

| Game                        | Category  | Players | Mobile / free / account | Integration | Host → player steps                            | Status                    |
| --------------------------- | --------- | ------- | ----------------------- | ----------- | ---------------------------------------------- | ------------------------- |
| Coup                        | Deduction | 3–8     | Yes / Yes / No          | Host Setup  | Set up Coup → open and join with code          | Available                 |
| Drawphone                   | Drawing   | 1+      | — / — / —               | Instant     | Start → automatic hub handoff                  | Featured                  |
| Fishbowl                    | Words     | 4+      | — / — / —               | Instant     | Start → automatic hub handoff                  | Featured                  |
| Gartic Phone                | Drawing   | 2–30    | Yes / Yes / No          | 1 Tap       | Create room + paste link → Join Game           | Featured                  |
| Codenames                   | Words     | 4–12    | Yes / Yes / No          | Instant     | Start → automatic hub handoff                  | Featured                  |
| PopSauce (Trivia)           | Trivia    | 2–50    | Yes / Yes / No          | Room Code   | Create room + enter code → open and enter code | Featured                  |
| BombParty                   | Words     | 2–16    | Yes / Yes / No          | Room Code   | Create room + enter code → open and enter code | Available                 |
| Just One                    | Words     | 1+      | — / — / —               | Instant     | Start → automatic hub handoff                  | Featured, hosting at risk |
| Longwave                    | Words     | 2–12+   | — / — / —               | Instant     | Start → automatic hub handoff                  | Featured                  |
| Avalon                      | Deduction | 5–10    | — / — / —               | Instant     | Start → automatic hub handoff                  | Featured                  |
| Love Letter                 | Other     | 2–4     | — / — / —               | Instant     | Start → automatic hub handoff                  | Available                 |
| Spyfall (netgames.io)       | Deduction | 3+      | — / — / —               | Instant     | Start → automatic hub handoff                  | Available                 |
| Secret Hitler (netgames.io) | Deduction | 5–10    | — / — / —               | Instant     | Start → automatic hub handoff                  | Available                 |
| Codewords                   | Words     | 4+      | — / — / —               | Instant     | Start → automatic hub handoff                  | Available                 |
| One Night Ultimate Werewolf | Deduction | 3–18    | — / — / —               | Instant     | Start → automatic hub handoff                  | Featured                  |
| Enigma                      | Words     | 4+      | — / — / —               | Instant     | Start → automatic hub handoff                  | Available                 |
| Raconteur                   | Writing   | 2+      | — / — / —               | Instant     | Start → automatic hub handoff                  | Available                 |
| Redacted                    | Writing   | 4+      | — / — / —               | Instant     | Start → automatic hub handoff                  | Available                 |
| Hodgepodge                  | Writing   | 2+      | — / — / —               | Instant     | Start → automatic hub handoff                  | Available                 |
| Taboo                       | Words     | 4–10    | Yes / Yes / No          | Room Code   | Create room + enter code → open and enter code | Available                 |
| QwiqWit                     | Social    | 3–25    | — / — / —               | Instant     | Start → automatic hub handoff                  | Available                 |
| Secret Hitler (ducci)       | Deduction | 5–10    | — / — / —               | Instant     | Start → automatic hub handoff                  | Available                 |
| skribbl.io                  | Drawing   | 2–20    | Yes / Yes / No          | 1 Tap       | Create room + paste link → Join Game           | Available                 |
| Snakeout                    | Deduction | 5–10    | — / — / —               | Instant     | Start → automatic hub handoff                  | Available                 |
| Spyfall (Tanner)            | Deduction | 4+      | — / — / —               | Instant     | Start → automatic hub handoff                  | Featured                  |
| Undercover (Imposter)       | Deduction | 4–12    | Yes / Yes / No          | 1 Tap       | Create room + paste link → Join Game           | Featured                  |
| Who's Most Likely To        | Social    | 3–12    | Yes / Yes / No          | 1 Tap       | Create room + paste link → Join Game           | Featured                  |
| Wayground Trivia (Quizizz)  | Trivia    | 2–30    | Yes / Yes / Yes (host)  | Room Code   | Create room + enter code → open and enter code | Available                 |
| werewolf-night.com          | Deduction | 5–16    | — / — / —               | Instant     | Start → automatic hub handoff                  | Featured                  |

## Featured/core games for seven to eight players

The configuration marks these as featured and their stated player ranges fit a
group of seven or eight: Drawphone, Fishbowl, Gartic Phone, Codenames,
PopSauce, Just One, Longwave, Avalon, One Night Ultimate Werewolf, Spyfall
(Tanner), Undercover, Who's Most Likely To, and werewolf-night.com. The random
picker considers player limits and chooses a fitting featured game before the
rest of the available catalog.

## Integration quality

-   **Instant / near-one-click:** Drawphone, Fishbowl, Codenames, Just One,
    Longwave, all netgames.io entries, Raconteur, Redacted, Hodgepodge, QwiqWit,
    Secret Hitler (ducci), Snakeout, Spyfall (Tanner), and werewolf-night.com.
-   **Direct room link / 1 Tap:** Gartic Phone, skribbl.io, Undercover, and
    Who's Most Likely To.
-   **Room code:** PopSauce, BombParty, Taboo, and Wayground Trivia.
-   **Host setup required:** Coup.
-   **Disabled/unavailable:** Protobowl and Set with Friends remain prefixed with
    `_` and excluded from the library. The audit identifies them as already
    disabled upstream; it contains no more specific rejection rationale.

## Existing Rocketcrab integrations

Commit `511150b` audited the live legacy integrations. It recorded all eleven
working, with no iframe-blocking headers. The current work retained them rather
than disabling or downgrading them. The recorded caveats are Just One's fragile
Heroku hosting and possible Fishbowl Render cold starts. The capability model
(`c832a35`) routes non-integrated games through the external launcher instead
of incorrectly attempting the legacy automatic flow.

## New and rejected games

`5c7483d` adds ten game entries through nine new config files: Coup, Gartic
Phone, Codenames, PopSauce, BombParty, Taboo, skribbl.io, Undercover, Who's
Most Likely To, and Wayground Trivia. The handoff description attributes the
research to MatMoore's `online-board-games-and-party-games` repository, but
the Git commits do not retain per-game source citations, so that attribution
cannot be independently reconstructed from this checkout.

No separate rejected-candidate research report exists in the repository. The
only documented rejected/disabled candidates are Protobowl and Set with
Friends, described above; no unsupported reason should be inferred.

## Party infrastructure

-   QR joining, party code, and copyable invite link: `b3cc184`.
-   Persistent external-game Game Ready screen, direct links, room codes, and
    return-to-party action: `d28cfeb` and `c832a35`.
-   Reconnection and original-host recovery after party recreation: `7838452`.
-   Current launcher behavior keeps the hub tab as the party anchor while an
    external game opens in a separate tab.

## Eight-player simulation

Passed on 2026-07-19:

-   New automated eight-client Socket.IO session test
    (`test/server/eightPlayerSession.test.ts`) exercises eight joins, integrated
    session handoff, host-loaded state, direct-link handoff, room-code handoff,
    return-to-party clearing, a player reconnect, host disconnect/reclaim, and a
    clean next launch.
-   A separate real local Socket.IO run against `http://localhost:3000` repeated
    the same eight-client sequence with Just One as the integrated game.
-   The production build found and this work fixed two defects: a missing empty
    game-list fallback in the library and `featured: undefined` values that
    prevented Next.js static export.

Not fully verified: actual gameplay inside third-party games, and visual mobile
browser interaction. The local browser automation executable is blocked by the
machine's application-control policy. The Party Game Hub handoff URLs, codes,
state synchronization, and reconnect behavior were verified locally; a real
device session is still needed for third-party-provider behavior.

## Game library UI

Cards now show a name, short description, category, player count, and a
player-facing integration badge: Instant, 1 Tap, Room Code, or Host Setup.
Featured games appear before category browsing. Favourites are browser-local
Dexie data (no accounts); they can be added or removed on a game detail page
and browsed through Favourites. Categories include Deduction, Words, Drawing,
Social, Trivia, Writing, and Other; existing search remains. The card layout is
single-column with large pressable cards and wrapped metadata for narrow phones.

## Git state and separability

Relevant feature branches retained locally: `feature/qr-party-join`,
`feature/external-game-launcher`, `feature/party-reconnect`,
`feature/game-library-audit`, `feature/game-capability-model`,
`feature/expanded-game-catalog`, and `feature/game-library-ui`.

The first six feature commits are `b3cc184`, `d28cfeb`, `7838452`, `511150b`,
`c832a35`, and `5c7483d`; each is merged into `dev` at `caa4822`. The library
completion and eight-player test are committed on `feature/game-library-ui`.

Potential upstream Rocketcrab contributions: QR/invite affordances, generic
reconnect/host recovery, the capability model/external launcher, and the game
library's generic favourites/random/card-quality improvements. Fork-specific
work: Party Game Hub curation, featured choices, the particular third-party
catalog, and this operation report.

## Production readiness

**YES, WITH MINOR LIMITATIONS.** The automated checks, production build, and
real local eight-client handoff all pass. The main remaining limitation is that
third-party games and mobile rendering still need a real seven-to-eight-person
device session; Just One and Fishbowl retain the hosting/cold-start risks noted
in the live audit.

## Next step

Deploy Party Game Hub to a public URL and perform a real-world game session
with seven to eight people.
