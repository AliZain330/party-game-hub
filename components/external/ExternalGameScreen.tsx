import { Button, Spacer } from "@nextui-org/react";
import { ExternalGame } from "../../types/types";
import ClickToCopy from "../common/ClickToCopy";
import PrimaryButton from "../common/PrimaryButton";
import SkinnyCard from "../common/SkinnyCard";

// shown to every player while an external (non-library) game is running.
// the game itself opens in a new tab so the party stays connected here.
const ExternalGameScreen = ({
    externalGame,
    isHost,
    onExitGame,
}: ExternalGameScreenProps): JSX.Element => {
    const { name, url, roomUrl, roomCode } = externalGame;

    const joinUrl = roomUrl || url;

    return (
        <div className="flex flex-col text-center space-y-4">
            <SkinnyCard>
                <div className="text-lg mt-2">🎮 Game Ready</div>
                <div className="text-3xl font-bold my-2">{name}</div>

                {roomCode && (
                    <>
                        <Spacer y={1} />
                        <div>Room code:</div>
                        <div
                            className="text-3xl font-bold my-1"
                            style={{
                                fontFamily: '"Inconsolata", monospace',
                                letterSpacing: "0.15em",
                            }}
                        >
                            {roomCode}
                        </div>
                        <div className="flex justify-center my-1">
                            <ClickToCopy text={roomCode}>
                                <Button size="sm">Copy code</Button>
                            </ClickToCopy>
                        </div>
                    </>
                )}

                <Spacer y={2} />
                <div className="flex justify-center">
                    <PrimaryButton
                        url={joinUrl}
                        size="lg"
                        color="success"
                        variant="shadow"
                    >
                        Join Game
                    </PrimaryButton>
                </div>
                <Spacer y={2} />
                <div className="text-sm opacity-70 px-2 pb-2">
                    The game opens in a new tab.
                    {roomCode
                        ? " Enter the room code if the game asks for one."
                        : ""}{" "}
                    Keep this tab open, and come back when you&apos;re done to
                    pick the next game!
                </div>
            </SkinnyCard>

            {isHost && (
                <div className="flex justify-center">
                    <PrimaryButton onClick={onExitGame} size="sm">
                        End game & return everyone to party
                    </PrimaryButton>
                </div>
            )}
        </div>
    );
};

type ExternalGameScreenProps = {
    externalGame: ExternalGame;
    isHost: boolean;
    onExitGame: () => void;
};

export default ExternalGameScreen;
