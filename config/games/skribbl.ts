import { ServerGame } from "../../types/types";
import { GameIntegration, RocketcrabMode } from "../../types/enums";

const game: ServerGame = {
    id: "skribbl",
    name: "skribbl.io",
    author: "ticedev",
    integrationCredit: {
        name: "Ali Zain",
        link: "https://github.com/AliZain330",
    },
    description: `Free multiplayer drawing and guessing pictionary. Each
        round one player draws a word while everyone else races to guess
        it. Supports private rooms with custom words, up to 20 players,
        and works great on phones.`,
    displayUrlText: "skribbl.io",
    displayUrlHref: "https://skribbl.io/",
    category: ["drawing", "easy"],
    players: "2-20",
    showOn: [RocketcrabMode.MAIN, RocketcrabMode.KIDS],
    minPlayers: 2,
    integration: GameIntegration.DIRECT_LINK,
    gameUrl: "https://skribbl.io/",
    needsRoomUrl: true,
    instructions:
        "Open skribbl.io, tap 'Create Private Room', then copy the invite " +
        "link (Invite button) and paste it below.",
    mobileFriendly: true,
    freeToPlay: true,
    requiresAccount: false,
    supportsAutomaticRoomCreation: false,
    supportsPlayerName: false,
    supportsHostDetection: false,
    supportsIframe: false,
};

export default game;
