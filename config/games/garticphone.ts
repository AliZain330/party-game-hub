import { ServerGame } from "../../types/types";
import { GameIntegration, RocketcrabMode } from "../../types/enums";

// gartic phone blocks iframes (X-Frame-Options: SAMEORIGIN) and has no
// public room-creation API, so the host creates the room and pastes the
// invite link; players join it in a new tab via the Game Ready screen.
const game: ServerGame = {
    id: "garticphone",
    name: "Gartic Phone",
    author: "Onrizon",
    integrationCredit: {
        name: "Ali Zain",
        link: "https://github.com/AliZain330",
    },
    description: `The telephone game with drawings! Everyone writes a
        weird sentence, then you take turns drawing other people's
        sentences and describing other people's drawings. The results are
        revealed as hilarious animated slideshows at the end.

        One of the best free drawing party games on the internet, great
        for 6-12 people on phones.`,
    displayUrlText: "garticphone.com",
    displayUrlHref: "https://garticphone.com/",
    category: ["drawing", "easy"],
    players: "2-30",
    featured: true,
    showOn: [RocketcrabMode.MAIN, RocketcrabMode.KIDS],
    minPlayers: 2,
    integration: GameIntegration.DIRECT_LINK,
    gameUrl: "https://garticphone.com/",
    needsRoomUrl: true,
    instructions:
        "Open garticphone.com, pick a mode and press START, then tap " +
        "INVITE and copy the invite link. Paste it below — everyone gets " +
        "a Join Game button.",
    mobileFriendly: true,
    freeToPlay: true,
    requiresAccount: false,
    supportsAutomaticRoomCreation: false,
    supportsPlayerName: false,
    supportsHostDetection: false,
    supportsIframe: false,
};

export default game;
