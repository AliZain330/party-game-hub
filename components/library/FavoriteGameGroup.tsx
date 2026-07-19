import { useEffect, useState } from "react";
import { ClientGame } from "../../types/types";
import { RocketcrabDexie } from "../../utils/dexie";
import GameGroup from "./GameGroup";

const FavoriteGameGroup = ({
    gameList,
    onSelectGame,
    onBack,
}: FavoriteGameGroupProps): JSX.Element => {
    const [games, setGames] = useState<Array<ClientGame> | undefined>();

    useEffect(() => {
        const getFavoriteGames = async () => {
            const db = new RocketcrabDexie();
            const favoriteIds = await db.getFavoriteIds();

            setGames(gameList.filter(({ id }) => favoriteIds.includes(id)));
        };
        getFavoriteGames();
    }, [gameList]);

    return (
        <GameGroup
            games={games}
            onSelectGame={onSelectGame}
            onBack={onBack}
            errorMessage="No favourites yet! Tap the ❤️ on a game's page to add it."
        />
    );
};

type FavoriteGameGroupProps = {
    gameList: Array<ClientGame>;
    onSelectGame: (id: string) => void;
    onBack: () => void;
};

export default FavoriteGameGroup;
