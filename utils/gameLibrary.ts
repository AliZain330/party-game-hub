import { GameStatusFlag } from "../types/enums";
import { ClientGame } from "../types/types";

export const isSuitableForPlayerCount = (
    game: ClientGame,
    playerCount?: number,
): boolean => {
    if (!playerCount) return true;

    return (
        (game.minPlayers === undefined || game.minPlayers <= playerCount) &&
        (game.maxPlayers === undefined || game.maxPlayers >= playerCount)
    );
};

// A featured game is preferred when one fits the group. This keeps Random
// Game useful on a busy game night without ever choosing a disabled game.
export const getRandomGame = (
    gameList: Array<ClientGame>,
    playerCount?: number,
    random: () => number = Math.random,
): ClientGame | undefined => {
    const suitableGames = gameList.filter(
        (game) =>
            game.status !== GameStatusFlag.UNAVAILABLE &&
            isSuitableForPlayerCount(game, playerCount),
    );
    const featuredGames = suitableGames.filter(({ featured }) => featured);
    const games = featuredGames.length ? featuredGames : suitableGames;

    return games[Math.floor(random() * games.length)];
};
