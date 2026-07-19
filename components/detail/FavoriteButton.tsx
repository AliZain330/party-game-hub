import { useEffect, useState } from "react";
import PrimaryButton from "../common/PrimaryButton";
import { RocketcrabDexie } from "../../utils/dexie";

// Favourites intentionally live only in this browser. A party host does not
// need an account to keep a short list for future game nights.
const FavoriteButton = ({ gameId }: FavoriteButtonProps): JSX.Element => {
    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        let active = true;
        const db = new RocketcrabDexie();

        db.isFavorite(gameId).then((favorite) => {
            if (active) setIsFavorite(favorite);
        });

        return () => {
            active = false;
            db.close();
        };
    }, [gameId]);

    const onToggleFavorite = async () => {
        const db = new RocketcrabDexie();
        const favorite = await db.toggleFavorite(gameId);
        db.close();
        setIsFavorite(favorite);
    };

    return (
        <PrimaryButton onClick={onToggleFavorite} size="sm">
            {isFavorite ? "♥ Remove favourite" : "♡ Add favourite"}
        </PrimaryButton>
    );
};

type FavoriteButtonProps = {
    gameId: string;
};

export default FavoriteButton;
