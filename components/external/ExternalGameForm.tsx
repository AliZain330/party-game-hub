import { Input } from "@nextui-org/react";
import { useState } from "react";
import { ExternalGame } from "../../types/types";
import PrimaryButton from "../common/PrimaryButton";
import SkinnyCard from "../common/SkinnyCard";

// host-only form for launching a game that is not in the game library.
// whatever is entered here is sent to every player as a "Game Ready"
// screen with a join link and optional room code.
const ExternalGameForm = ({
    onLaunch,
    onCancel,
}: ExternalGameFormProps): JSX.Element => {
    const [name, setName] = useState("");
    const [url, setUrl] = useState("");
    const [roomUrl, setRoomUrl] = useState("");
    const [roomCode, setRoomCode] = useState("");

    const normalizedUrl = normalizeUrl(url);
    const normalizedRoomUrl = normalizeUrl(roomUrl);

    const canLaunch =
        name.trim().length > 0 &&
        name.trim().length <= 50 &&
        isValidHttpUrl(normalizedUrl) &&
        (!roomUrl.trim() || isValidHttpUrl(normalizedRoomUrl)) &&
        roomCode.trim().length <= 32;

    const onLaunchClick = () => {
        if (!canLaunch) return;

        onLaunch({
            name: name.trim(),
            url: normalizedUrl,
            ...(roomUrl.trim() ? { roomUrl: normalizedRoomUrl } : {}),
            ...(roomCode.trim() ? { roomCode: roomCode.trim() } : {}),
        });
    };

    return (
        <div className="flex flex-col space-y-4 text-center">
            <SkinnyCard>
                <div className="text-xl font-bold mb-1">
                    🔗 Launch External Game
                </div>
                <div className="text-sm mb-3">
                    For games that aren&apos;t in the library. Everyone in the
                    party will get a &quot;Game Ready&quot; screen with a join
                    link{roomCode ? " and the room code" : ""}.
                </div>
                <div className="flex flex-col gap-3">
                    <Input
                        label="Game name"
                        placeholder="e.g. skribbl.io"
                        value={name}
                        maxLength={50}
                        onChange={({ target }) => setName(target.value)}
                        isRequired
                    />
                    <Input
                        label="Game website"
                        placeholder="e.g. https://skribbl.io"
                        value={url}
                        type="url"
                        onChange={({ target }) => setUrl(target.value)}
                        isRequired
                        autoCapitalize="none"
                        autoCorrect="off"
                    />
                    <Input
                        label="Direct room link (optional)"
                        placeholder="paste a private room link"
                        value={roomUrl}
                        type="url"
                        onChange={({ target }) => setRoomUrl(target.value)}
                        description="If provided, players join this link directly."
                        autoCapitalize="none"
                        autoCorrect="off"
                    />
                    <Input
                        label="Room code (optional)"
                        placeholder="e.g. ABCD"
                        value={roomCode}
                        maxLength={32}
                        onChange={({ target }) => setRoomCode(target.value)}
                        description="Shown to every player with a copy button."
                        autoCapitalize="none"
                        autoCorrect="off"
                    />
                </div>
            </SkinnyCard>
            <div className="flex justify-center space-x-2">
                <PrimaryButton onClick={onCancel}>Cancel</PrimaryButton>
                <PrimaryButton
                    onClick={onLaunchClick}
                    disabled={!canLaunch}
                    color={canLaunch ? "success" : "default"}
                    variant="shadow"
                >
                    Launch for everyone
                </PrimaryButton>
            </div>
        </div>
    );
};

// people often type "skribbl.io" instead of "https://skribbl.io"
const normalizeUrl = (value: string): string => {
    const trimmed = value.trim();
    if (!trimmed) return "";
    return /^https?:\/\//i.test(trimmed) ? trimmed : "https://" + trimmed;
};

const isValidHttpUrl = (value: string): boolean => {
    try {
        const { protocol, hostname } = new URL(value);
        return (
            (protocol === "http:" || protocol === "https:") &&
            hostname.includes(".")
        );
    } catch {
        return false;
    }
};

type ExternalGameFormProps = {
    onLaunch: (externalGame: ExternalGame) => void;
    onCancel: () => void;
};

export default ExternalGameForm;
