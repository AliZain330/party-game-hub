import CategoryGroup from "./CategoryGroup";
import { Input, Spacer } from "@nextui-org/react";
import FilteredGameGroup from "./FilteredGameGroup";
import RecentGameGroup from "./RecentGameGroup";
import FavoriteGameGroup from "./FavoriteGameGroup";
import GameBox from "./GameBox";
import PrimaryButton from "../common/PrimaryButton";
import { ClientGameLibrary, LibraryState } from "../../types/types";
import { getRandomGame } from "../../utils/gameLibrary";

const GameLibrary = ({
    gameLibrary,
    onDone,
    backToLabel,
    setViewingGameId,
    libraryState,
    playerCount,
}: GameLibraryProps): JSX.Element => {
    const { selectedCategory, setSelectedCategory, search, setSearch } =
        libraryState;
    const gameList = gameLibrary.gameList ?? [];

    const fullCategory = gameLibrary?.categories?.find(
        ({ id }) => id === selectedCategory,
    );

    const categoryName = fullCategory ? fullCategory.name + " " : "";

    const showRecentGames = selectedCategory === "recent";
    const showFavoriteGames = selectedCategory === "favorites";

    const featuredGames = gameList.filter(({ featured }) => featured);

    const onRandomGame = () => {
        const randomGame = getRandomGame(gameList, playerCount);
        if (!randomGame) return;
        setViewingGameId(randomGame.id);
    };

    return (
        <div style={{ textAlign: "center", justifyContent: "center" }}>
            <Spacer y={2} />
            <h4>{categoryName}Games</h4>
            <Spacer y={1} />
            {!selectedCategory && (
                <SearchBox search={search} onSearchChange={setSearch} />
            )}
            {!selectedCategory && !search && featuredGames.length > 0 && (
                <>
                    <div className="text-left font-bold">⭐ Featured</div>
                    <div className="my-2 gap-2 grid grid-cols-1">
                        {featuredGames.map((game) => (
                            <GameBox
                                key={game.id}
                                game={game}
                                onClick={setViewingGameId}
                            />
                        ))}
                    </div>
                    <div className="flex justify-center my-3">
                        <PrimaryButton onClick={onRandomGame} size="sm">
                            🎲 Pick a random game
                        </PrimaryButton>
                    </div>
                    <div className="text-left font-bold">All games</div>
                    <Spacer y={1} />
                </>
            )}
            {!selectedCategory && !search && (
                <CategoryGroup
                    categories={gameLibrary.categories}
                    onSelectCategory={setSelectedCategory}
                    onDone={onDone}
                    backToLabel={backToLabel}
                />
            )}
            {(selectedCategory || search) &&
                !showRecentGames &&
                !showFavoriteGames && (
                    <FilteredGameGroup
                        gameList={gameList}
                        onSelectGame={(gameId) => {
                            setViewingGameId(gameId);
                        }}
                        nameFilter={search}
                        categoryFilter={selectedCategory}
                        onBack={() => {
                            setSelectedCategory("");
                            setSearch("");
                        }}
                    />
                )}
            {showRecentGames && (
                <RecentGameGroup
                    gameList={gameList}
                    onSelectGame={(gameId) => {
                        setViewingGameId(gameId);
                    }}
                    onBack={() => {
                        setSelectedCategory("");
                        setSearch("");
                    }}
                />
            )}
            {showFavoriteGames && (
                <FavoriteGameGroup
                    gameList={gameList}
                    onSelectGame={(gameId) => {
                        setViewingGameId(gameId);
                    }}
                    onBack={() => {
                        setSelectedCategory("");
                        setSearch("");
                    }}
                />
            )}
        </div>
    );
};

const SearchBox = ({ search, onSearchChange }) => (
    <>
        <Input
            size="lg"
            placeholder="Search"
            width="100%"
            value={search}
            onValueChange={onSearchChange}
        />
        <Spacer y={1} />
    </>
);

type GameLibraryProps = {
    gameLibrary: ClientGameLibrary;
    onDone: () => void;
    backToLabel: string;
    setViewingGameId: (gameId: string) => void;
    libraryState: LibraryState;
    playerCount?: number;
};

export default GameLibrary;
