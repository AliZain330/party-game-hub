import { Button, Card, CardBody } from "@nextui-org/react";
import { useState } from "react";
import QRCode from "react-qr-code";
import ClickToCopy from "../common/ClickToCopy";

const ShareButtons = ({ code }: ShareButtonsProps) => {
    const [showQR, setShowQR] = useState(true);

    const joinUrl =
        typeof window !== "undefined"
            ? window.location.origin + "/" + code
            : "";

    const canShare = typeof navigator !== "undefined" && !!navigator.share;

    return (
        <Card>
            <CardBody className="text-center items-center">
                <div>Scan to join! Party code:</div>
                <div
                    className="text-3xl font-bold my-1"
                    style={{
                        fontFamily: '"Inconsolata", monospace',
                        letterSpacing: "0.2em",
                    }}
                >
                    {code}
                </div>
                {showQR && joinUrl && (
                    <div className="bg-white p-3 rounded-lg my-2">
                        <QRCode
                            value={joinUrl}
                            size={176}
                            aria-label={"QR code to join party " + code}
                        />
                    </div>
                )}
                <div className="flex flex-row flex-wrap gap-2 justify-center mt-1">
                    {canShare && (
                        <Button
                            onClick={() =>
                                navigator.share({
                                    title: "Rocketcrab",
                                    text: "Join my Rocketcrab party!",
                                    url: joinUrl,
                                })
                            }
                            fullWidth={false}
                        >
                            Share
                        </Button>
                    )}

                    <ClickToCopy text={joinUrl}>
                        <Button>Copy invite link</Button>
                    </ClickToCopy>

                    <Button onClick={() => setShowQR(!showQR)}>
                        {showQR ? "Hide QR" : "Show QR"}
                    </Button>
                </div>
            </CardBody>
        </Card>
    );
};

type ShareButtonsProps = {
    code: string;
};

export default ShareButtons;
