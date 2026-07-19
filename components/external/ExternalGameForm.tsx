import { Input } from "@nextui-org/react";
import { useState } from "react";
import { ExternalGame } from "../../types/types";
import PrimaryButton from "../common/PrimaryButton";
import SkinnyCard from "../common/SkinnyCard";

// host-only form for launching a game through the external launcher.
// used two ways:
// - freeform: host enters any game name + URL (the "Launch External Game"
//   button in the lobby)
// - preset: a library game with integration directLink/roomCode/manual
//   prefills everything and only asks the host for what's missing
export type ExternalGamePreset = {
    name: string;
    url?: string;
    instructions?: string;
    needsRoomUrl?: boolean;
    needsRoomCode?: boolean;
    roomUrlTemplate?: string;
};

const ExternalGameForm = ({
    preset,
    onLaunch,
    onCancel,
}: ExternalGameFormProps): JSX.Element => {
    const [name, setName] = useState(preset?.name ?? "");
    const [url, setUrl] = useState(preset?.url ?? "");
    const [roomUrl, setRoomUrl] = useState("");
    const [roomCode, setRoomCode] = useState("");

    const normalizedUrl = normalizeUrl(url);
    const normalizedRoomUrl = normalizeUrl(roomUrl);

    const roomUrlOk = preset?.needsRoomUrl
        ? isValidHttpUrl(normalizedRoomUrl)
        : !roomUrl.trim() || isValidHttpUrl(normalizedRoomUrl);
    const roomCodeOk = preset?.needsRoomCode
        ? roomCode.trim().length > 0 && roomCode.trim().length <= 32
        : roomCode.trim().length <= 32;

    const canLaunch =
        name.trim().length > 0 &&
        name.trim().length <= 50 &&
        isValidHttpUrl(normalizedUrl) &&
        roomUrlOk &&
        roomCodeOk;

    const onLaunchClick = () => {
        if (!canLaunch) return;

        const code = roomCode.trim();

        // build a direct join link from the room code when the game has a
        // predictable room URL, so players get one-tap join AND the code
        const templatedRoomUrl =
            !roomUrl.trim() && code && preset?.roomUrlTemplate
                ? preset.roomUrlTemplate.replace(
                      "{code}",
                      encodeURIComponent(code),
                  )
                : "";

        onLaunch({
            name: name.trim(),
            url: normalizedUrl,
            ...(roomUrl.trim()
                ? { roomUrl: normalizedRoomUrl }
                : templatedRoomUrl
                  ? { roomUrl: templatedRoomUrl }
                  : {}),
            ...(code ? { roomCode: code } : {}),
        });
    };

    // in preset mode, only show the fields the host actually has to fill
    const showNameInput = !preset;
    const showUrlInput = !preset || !preset.url;
    const showRoomUrlInput = !preset || preset.needsRoomUrl;
    const showRoomCodeInput = !preset || preset.needsRoomCode;

    return (
        <div className="flex flex-col space-y-4 text-center">
            <SkinnyCard>
                <div className="text-xl font-bold mb-1">
                    {preset
                        ? `🎮 Set Up ${preset.name}`
                        : "🔗 Launch External Game"}
                </div>
                <div className="text-sm mb-3">
                    {preset?.instructions ??
                        'For games that aren\'t in the library. Everyone in the party will get a "Game Ready" screen with a join link.'}
                </div>
                {preset?.url && (
                    <div className="mb-3">
                        <PrimaryButton url={preset.url} size="sm">
                            Open {shortHost(preset.url)} to create the room
                        </PrimaryButton>
                    </div>
                )}
                <div className="flex flex-col gap-3">
                    {showNameInput && (
                        <Input
                            label="Game name"
                            placeholder="e.g. skribbl.io"
                            value={name}
                            maxLength={50}
                            onChange={({ target }) => setName(target.value)}
                            isRequired
                        />
                    )}
                    {showUrlInput && (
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
                    )}
                    {showRoomUrlInput && (
                        <Input
                            label={
                                preset?.needsRoomUrl
                                    ? "Room link"
                                    : "Direct room link (optional)"
                            }
                            placeholder="paste the room link here"
                            value={roomUrl}
                            type="url"
                            onChange={({ target }) => setRoomUrl(target.value)}
                            description="Players join this link directly."
                            isRequired={!!preset?.needsRoomUrl}
                            autoCapitalize="none"
                            autoCorrect="off"
                        />
                    )}
                    {showRoomCodeInput && (
                        <Input
                            label={
                                preset?.needsRoomCode
                                    ? "Room code"
                                    : "Room code (optional)"
                            }
                            placeholder="e.g. ABCD"
                            value={roomCode}
                            maxLength={32}
                            onChange={({ target }) => setRoomCode(target.value)}
                            description="Shown to every player with a copy button."
                            isRequired={!!preset?.needsRoomCode}
                            autoCapitalize="none"
                            autoCorrect="off"
                        />
                    )}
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

const shortHost = (url: string): string => {
    try {
        return new URL(normalizeUrl(url)).hostname.replace(/^www\./, "");
    } catch {
        return url;
    }
};

type ExternalGameFormProps = {
    preset?: ExternalGamePreset;
    onLaunch: (externalGame: ExternalGame) => void;
    onCancel: () => void;
};

export default ExternalGameForm;
