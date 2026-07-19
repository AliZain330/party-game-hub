import { GameIntegration } from "../types/enums";
import { ClientGame } from "../types/types";

// games without an explicit integration level are classic connectToGame games
export const getGameIntegration = (game?: ClientGame): GameIntegration =>
    game?.integration ?? GameIntegration.INTEGRATED;

// external games launch through the external launcher instead of GAME_START
export const isExternalGame = (game?: ClientGame): boolean =>
    getGameIntegration(game) !== GameIntegration.INTEGRATED;

// player-facing labels; never expose technical terms like iframe or API
export const INTEGRATION_LABELS: Record<GameIntegration, string> = {
    [GameIntegration.INTEGRATED]: "Instant",
    [GameIntegration.DIRECT_LINK]: "1 Tap",
    [GameIntegration.ROOM_CODE]: "Room Code",
    [GameIntegration.MANUAL]: "Manual Setup",
};
