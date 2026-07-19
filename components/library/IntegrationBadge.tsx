import { Chip } from "@nextui-org/react";
import { GameIntegration } from "../../types/enums";
import { ClientGame } from "../../types/types";
import {
    getGameIntegration,
    INTEGRATION_LABELS,
} from "../../utils/gameIntegration";

// player-facing launch-quality chip: Instant / 1 Tap / Room Code / Manual Setup
const BADGE_COLORS: Record<
    GameIntegration,
    "success" | "primary" | "warning" | "default"
> = {
    [GameIntegration.INTEGRATED]: "success",
    [GameIntegration.DIRECT_LINK]: "primary",
    [GameIntegration.ROOM_CODE]: "warning",
    [GameIntegration.MANUAL]: "default",
};

const IntegrationBadge = ({ game }: IntegrationBadgeProps): JSX.Element => {
    const integration = getGameIntegration(game);

    return (
        <Chip size="sm" variant="flat" color={BADGE_COLORS[integration]}>
            {INTEGRATION_LABELS[integration]}
        </Chip>
    );
};

type IntegrationBadgeProps = {
    game: ClientGame;
};

export default IntegrationBadge;
