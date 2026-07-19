import { ServerGame } from "../../types/types";
import { GameIntegration, RocketcrabMode } from "../../types/enums";

const game: ServerGame = {
    id: "votemostlikely",
    name: "Who's Most Likely To",
    author: "votemostlikely.com",
    integrationCredit: {
        name: "Ali Zain",
        link: "https://github.com/AliZain330",
    },
    description: `The classic party question game, synchronized on
        everyone's phones: a "Who's most likely to..." question appears,
        everyone secretly votes for a player, and the results are
        revealed together. Simple, free, and made for groups of 3-12.`,
    displayUrlText: "votemostlikely.com",
    displayUrlHref: "https://votemostlikely.com/",
    category: ["social", "easy"],
    players: "3-12",
    featured: true,
    showOn: [RocketcrabMode.MAIN],
    minPlayers: 3,
    maxPlayers: 12,
    integration: GameIntegration.DIRECT_LINK,
    gameUrl: "https://votemostlikely.com/",
    needsRoomUrl: true,
    instructions:
        "Open the site, create a room, then copy the invite link and " +
        "paste it below.",
    mobileFriendly: true,
    freeToPlay: true,
    requiresAccount: false,
    supportsAutomaticRoomCreation: false,
    supportsPlayerName: false,
    supportsHostDetection: false,
    supportsIframe: false,
};

export default game;
