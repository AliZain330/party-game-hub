import { Card } from "@nextui-org/react";
import { ClientGame } from "../../types/types";
import IntegrationBadge from "./IntegrationBadge";

const GameBox = ({ game, onClick }: GameBoxProps): JSX.Element => {
    const category = getPrimaryCategory(game);
    const description = getShortDescription(game.description);

    return (
        <Card onPress={() => onClick(game.id)} isPressable className="min-h-28">
            <div className="text-left mx-4 my-3 pr-8">
                <div className="flex items-center gap-2 flex-wrap">
                    <b>{game.name}</b>
                    <IntegrationBadge game={game} />
                </div>
                <div className="text-gray-400">
                    {category}
                    {game.players ? ` · ${game.players} players` : ""}
                </div>
                {description && (
                    <div className="mt-1 text-sm text-gray-500">
                        {description}
                    </div>
                )}
            </div>

            <span className="absolute right-4 top-1/2 -translate-y-1/2">
                ➡️
            </span>
        </Card>
    );
};

const PRIMARY_CATEGORY_IDS = [
    "deduction",
    "words",
    "drawing",
    "social",
    "trivia",
    "writing",
    "other",
];

const getPrimaryCategory = (game: ClientGame): string => {
    const category = game.category?.find((id) =>
        PRIMARY_CATEGORY_IDS.includes(id),
    );

    return category ? category[0].toUpperCase() + category.slice(1) : "Other";
};

const getShortDescription = (description?: string): string => {
    if (!description) return "";

    const singleLine = description.replace(/\s+/g, " ").trim();
    return singleLine.length > 118
        ? singleLine.slice(0, 115).trimEnd() + "…"
        : singleLine;
};

type GameBoxProps = {
    game: ClientGame;
    onClick: (name: string) => void;
};

export default GameBox;
