import { ServerGame } from "../../types/types";
import { randomBytes } from "crypto";
import { GameIntegration, RocketcrabMode } from "../../types/enums";

// horsepaste is an open-source Codenames implementation. any room name in
// the URL is a valid room, so we can create a fresh shared board for the
// party without any API call (same trick as longwave).
const game: ServerGame = {
    id: "horsepaste",
    name: "Codenames",
    author: "Jack Bowens",
    integrationCredit: {
        name: "Ali Zain",
        link: "https://github.com/AliZain330",
    },
    basedOn: {
        game: "Codenames",
        author: "Vlaada Chvátil",
        link: "https://codenamesgame.com/",
        bggId: 178900,
    },
    description: `The classic word-association team game. Two rival
        spymasters know the secret identities of 25 agents. Their teammates
        know the agents only by their codenames. Spymasters give one-word
        clues; teammates try to guess their team's words — and avoid the
        assassin!

        This uses horsepaste.com, a free open-source Codenames board.
        Split into two teams, pick a spymaster each, and play with the
        whole room on one shared board.`,
    displayUrlText: "horsepaste.com",
    displayUrlHref: "https://www.horsepaste.com/",
    guideId: "codenames",
    category: ["words", "medium"],
    players: "4-12",
    featured: true,
    showOn: [RocketcrabMode.MAIN],
    minPlayers: 4,
    integration: GameIntegration.INTEGRATED,
    mobileFriendly: true,
    freeToPlay: true,
    requiresAccount: false,
    supportsAutomaticRoomCreation: true,
    supportsPlayerName: false,
    supportsHostDetection: false,
    supportsIframe: true,
    connectToGame: async () => {
        const id = randomBytes(6).toString("hex");
        return {
            player: { url: "https://www.horsepaste.com/rocketcrab-" + id },
        };
    },
};

export default game;
