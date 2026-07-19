import { ServerGame } from "../../types/types";
import { GameIntegration, RocketcrabMode } from "../../types/enums";

// open-source Undercover / Imposter / Mr White word game. peer-to-peer
// rooms are created by the host in the browser, so the host shares the
// room link. self-hostable (github.com/antebrl/undercover-word-game) if
// the hosted instance ever disappears.
const game: ServerGame = {
    id: "undercover",
    name: "Undercover (Imposter)",
    author: "antebrl",
    integrationCredit: {
        name: "Ali Zain",
        link: "https://github.com/AliZain330",
    },
    basedOn: {
        game: "Undercover / Mr. White",
        link: "https://github.com/antebrl/undercover-word-game",
    },
    description: `Everyone secretly receives a word on their own phone —
        but the undercover agents get a slightly different word, and
        Mr. White gets nothing at all! Take turns describing your word,
        then vote on who doesn't belong. Imposters win by surviving or
        by guessing the citizens' word.

        Free, open source, no accounts, and every player gets their role
        privately on their own phone.`,
    displayUrlText: "undercover.localplayer.dev",
    displayUrlHref: "https://undercover.localplayer.dev/",
    category: ["deduction", "easy"],
    players: "4-12",
    featured: true,
    showOn: [RocketcrabMode.MAIN, RocketcrabMode.KIDS],
    minPlayers: 4,
    integration: GameIntegration.DIRECT_LINK,
    gameUrl: "https://undercover.localplayer.dev/",
    needsRoomUrl: true,
    instructions:
        "Open the site, create a game, then copy the room link from your " +
        "browser (or the invite button) and paste it below.",
    mobileFriendly: true,
    freeToPlay: true,
    requiresAccount: false,
    supportsAutomaticRoomCreation: false,
    supportsPlayerName: false,
    supportsHostDetection: false,
    supportsIframe: true,
};

export default game;
