import { GameStatusFlag } from "../../types/enums";
import { ClientGame } from "../../types/types";
import {
    getRandomGame,
    isSuitableForPlayerCount,
} from "../../utils/gameLibrary";

const game = (overrides: Partial<ClientGame>): ClientGame =>
    ({
        id: "game",
        name: "Game",
        displayUrlText: "game.example",
        displayUrlHref: "https://game.example",
        showOn: [],
        ...overrides,
    }) as ClientGame;

describe("game-library random selection", () => {
    it("uses player limits when they are available", () => {
        expect(isSuitableForPlayerCount(game({ minPlayers: 4 }), 3)).toBe(
            false,
        );
        expect(isSuitableForPlayerCount(game({ maxPlayers: 7 }), 8)).toBe(
            false,
        );
        expect(
            isSuitableForPlayerCount(game({ minPlayers: 4, maxPlayers: 8 }), 8),
        ).toBe(true);
        expect(isSuitableForPlayerCount(game({}), 8)).toBe(true);
    });

    it("prefers featured games that fit the current party", () => {
        const selected = getRandomGame(
            [
                game({ id: "too-small", featured: true, maxPlayers: 4 }),
                game({ id: "featured", featured: true, minPlayers: 4 }),
                game({ id: "regular" }),
            ],
            8,
            () => 0,
        );

        expect(selected.id).toBe("featured");
    });

    it("never selects an unavailable game", () => {
        const selected = getRandomGame(
            [
                game({
                    id: "unavailable",
                    featured: true,
                    status: GameStatusFlag.UNAVAILABLE,
                }),
                game({ id: "available" }),
            ],
            8,
            () => 0,
        );

        expect(selected.id).toBe("available");
    });

    it("returns undefined when no game fits the party", () => {
        expect(
            getRandomGame([game({ maxPlayers: 4 })], 8, () => 0),
        ).toBeUndefined();
    });
});
