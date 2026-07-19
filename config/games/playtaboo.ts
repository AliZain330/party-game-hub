import { ServerGame } from "../../types/types";
import { GameIntegration, RocketcrabMode } from "../../types/enums";

const game: ServerGame = {
    id: "playtaboo",
    name: "Taboo",
    author: "playtaboo.com",
    integrationCredit: {
        name: "Ali Zain",
        link: "https://github.com/AliZain330",
    },
    basedOn: {
        game: "Taboo",
        author: "Brian Hersch",
        bggId: 1111,
    },
    description: `Get your team to say the word at the top of the card —
        without saying any of the five forbidden words below it! Split
        into two teams and take turns giving clues against the clock.`,
    displayUrlText: "playtaboo.com",
    displayUrlHref: "https://playtaboo.com/",
    category: ["words", "easy"],
    players: "4-10",
    showOn: [RocketcrabMode.MAIN],
    minPlayers: 4,
    integration: GameIntegration.ROOM_CODE,
    gameUrl: "https://playtaboo.com/",
    needsRoomCode: true,
    instructions:
        "Open playtaboo.com, create a new game, then enter the game code " +
        "shown there below. Players open the site and join with the code.",
    mobileFriendly: true,
    freeToPlay: true,
    requiresAccount: false,
    supportsAutomaticRoomCreation: false,
    supportsPlayerName: false,
    supportsHostDetection: false,
    supportsIframe: false,
};

export default game;
