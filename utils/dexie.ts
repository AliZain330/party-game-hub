import Dexie from "dexie";

export class RocketcrabDexie extends Dexie {
    recentGames: Dexie.Table<RecentGame, string>;
    favoriteGames: Dexie.Table<FavoriteGame, string>;

    constructor() {
        super("RocketcrabDexie");
        this.version(1).stores({
            recentGames: "gameId,date",
        });
        this.version(2).stores({
            recentGames: "gameId,date",
            favoriteGames: "gameId",
        });
        this.recentGames = this.table("recentGames");
        this.favoriteGames = this.table("favoriteGames");
    }

    addGame(gameId: string): void {
        this.recentGames.put({ gameId, date: Date.now() });
    }

    async isFavorite(gameId: string): Promise<boolean> {
        return !!(await this.favoriteGames.get(gameId));
    }

    // returns the new favorite state
    async toggleFavorite(gameId: string): Promise<boolean> {
        if (await this.isFavorite(gameId)) {
            await this.favoriteGames.delete(gameId);
            return false;
        }
        await this.favoriteGames.put({ gameId });
        return true;
    }

    async getFavoriteIds(): Promise<Array<string>> {
        const favorites = await this.favoriteGames.toArray();
        return favorites.map(({ gameId }) => gameId);
    }
}

type RecentGame = {
    gameId?: string;
    date: number;
};

type FavoriteGame = {
    gameId: string;
};
