import { ServerGame } from "../../types/types";
import { GameIntegration, RocketcrabMode } from "../../types/enums";

// treason (coup.thebrown.net) is an open-source Coup implementation.
// private games are joined by picking the game from the site's list and
// entering its password, so this is a manual-setup game: the host sets a
// password and shares it as the "room code".
const game: ServerGame = {
    id: "coup",
    name: "Coup",
    author: "Chris Brown (treason)",
    integrationCredit: {
        name: "Ali Zain",
        link: "https://github.com/AliZain330",
    },
    basedOn: {
        game: "Coup",
        author: "Rikki Tahta",
        bggId: 131357,
    },
    description: `Bluff, lie, and assassinate your way to power! Each
        player has two hidden influence cards and claims card powers they
        may or may not have. Call someone's bluff — or get caught in your
        own. Last player with influence wins.`,
    displayUrlText: "coup.thebrown.net",
    displayUrlHref: "https://coup.thebrown.net/",
    guideUrl: "https://www.ultraboardgames.com/coup/game-rules.php",
    category: ["deduction", "medium"],
    players: "3-8",
    showOn: [RocketcrabMode.MAIN],
    minPlayers: 3,
    maxPlayers: 8,
    integration: GameIntegration.MANUAL,
    gameUrl: "https://coup.thebrown.net/",
    needsRoomCode: true,
    instructions:
        "Open the site, enter your name, choose 'Create private game' and " +
        "set a password. Enter that password below as the room code — " +
        "players open the site, find your game, and type it in.",
    mobileFriendly: true,
    freeToPlay: true,
    requiresAccount: false,
    supportsAutomaticRoomCreation: false,
    supportsPlayerName: false,
    supportsHostDetection: false,
    supportsIframe: true,
};

export default game;
