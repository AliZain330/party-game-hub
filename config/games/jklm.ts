import { ServerGame } from "../../types/types";
import { GameIntegration, RocketcrabMode } from "../../types/enums";

// jklm.fun rooms use a 4-letter code and a predictable room URL
// (jklm.fun/CODE), so players get a one-tap join link built from the
// code the host enters. no accounts needed for anyone.
const gameTemplate = (
    partial: Partial<ServerGame> & { id: string; name: string },
): ServerGame => ({
    author: "Sparklin Labs",
    integrationCredit: {
        name: "Ali Zain",
        link: "https://github.com/AliZain330",
    },
    displayUrlText: "jklm.fun",
    displayUrlHref: "https://jklm.fun/",
    showOn: [RocketcrabMode.MAIN],
    integration: GameIntegration.ROOM_CODE,
    gameUrl: "https://jklm.fun/",
    needsRoomCode: true,
    roomUrlTemplate: "https://jklm.fun/{code}",
    instructions:
        "Open jklm.fun, start the game mode, and a room is created " +
        "instantly. Enter its 4-letter room code below — everyone gets a " +
        "one-tap join link.",
    mobileFriendly: true,
    freeToPlay: true,
    requiresAccount: false,
    supportsAutomaticRoomCreation: false,
    supportsPlayerName: false,
    supportsHostDetection: false,
    supportsIframe: false,
    ...partial,
});

const games: Array<ServerGame> = [
    gameTemplate({
        id: "jklm-popsauce",
        name: "PopSauce (Trivia)",
        description: `Fast-paced trivia on jklm.fun: a picture, quote, or
            question appears and everyone races to type the answer first.
            Pick the question packs you like (general culture, movies,
            music, flags...). Free, no accounts, works great on phones.`,
        category: ["trivia", "easy"],
        players: "2-50",
        minPlayers: 2,
        featured: true,
    }),
    gameTemplate({
        id: "jklm-bombparty",
        name: "BombParty",
        description: `The explosive word game on jklm.fun: type a word
            containing the given syllable before the bomb blows up in
            your hands! Simple, frantic, and hilarious with a big group.`,
        category: ["words", "easy"],
        players: "2-16",
        minPlayers: 2,
    }),
];

export default games;
