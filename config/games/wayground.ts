import { ServerGame } from "../../types/types";
import { GameIntegration, RocketcrabMode } from "../../types/enums";

// wayground (formerly Quizizz): huge library of ready-made quizzes and a
// custom quiz editor. free tier allows 30 live players; only the host
// needs an account — players just enter the join code and a nickname.
const game: ServerGame = {
    id: "wayground",
    name: "Wayground Trivia (Quizizz)",
    author: "Wayground",
    integrationCredit: {
        name: "Ali Zain",
        link: "https://github.com/AliZain330",
    },
    description: `Kahoot-style live trivia with a much friendlier free
        tier (30 players). Pick any ready-made quiz — movies, sports,
        general knowledge — or build your own custom family quiz. Players
        answer on their phones and a live leaderboard keeps score.

        Note: the host needs a free Wayground account; players don't.`,
    displayUrlText: "wayground.com",
    displayUrlHref: "https://wayground.com/",
    category: ["trivia", "easy"],
    players: "2-30",
    showOn: [RocketcrabMode.MAIN, RocketcrabMode.KIDS],
    minPlayers: 2,
    integration: GameIntegration.ROOM_CODE,
    gameUrl: "https://wayground.com/join",
    needsRoomCode: true,
    instructions:
        "Sign in at wayground.com (free account), pick a quiz, press " +
        "'Start a live quiz', then enter the join code below. Players " +
        "land on the join page and type the code.",
    mobileFriendly: true,
    freeToPlay: true,
    requiresAccount: true, // host only; players join with just the code
    supportsAutomaticRoomCreation: false,
    supportsPlayerName: false,
    supportsHostDetection: false,
    supportsIframe: false,
};

export default game;
