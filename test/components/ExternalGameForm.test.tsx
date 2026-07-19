import React from "react";
import { render, fireEvent } from "../testUtils";
import ExternalGameForm from "../../components/external/ExternalGameForm";

describe("components/external/ExternalGameForm.tsx", () => {
    it("freeform mode shows name and url inputs", () => {
        const { getByLabelText } = render(
            <ExternalGameForm onLaunch={jest.fn()} onCancel={jest.fn()} />,
            {},
        );

        expect(getByLabelText(/Game name/)).toBeTruthy();
        expect(getByLabelText(/Game website/)).toBeTruthy();
    });

    it("room-code preset only asks for the room code", () => {
        const { getByLabelText, queryByLabelText, getByText } = render(
            <ExternalGameForm
                preset={{
                    name: "PopSauce",
                    url: "https://jklm.fun",
                    needsRoomCode: true,
                    instructions: "Create a room on jklm.fun first.",
                }}
                onLaunch={jest.fn()}
                onCancel={jest.fn()}
            />,
            {},
        );

        expect(getByText("🎮 Set Up PopSauce")).toBeTruthy();
        expect(getByText("Create a room on jklm.fun first.")).toBeTruthy();
        expect(getByLabelText(/Room code/)).toBeTruthy();
        expect(queryByLabelText(/Game name/)).toBeFalsy();
        expect(queryByLabelText(/Game website/)).toBeFalsy();
        expect(queryByLabelText(/Room link/)).toBeFalsy();
    });

    it("room-code preset requires the code before launching", () => {
        const onLaunch = jest.fn();
        const { getByLabelText, getByText } = render(
            <ExternalGameForm
                preset={{
                    name: "PopSauce",
                    url: "https://jklm.fun",
                    needsRoomCode: true,
                }}
                onLaunch={onLaunch}
                onCancel={jest.fn()}
            />,
            {},
        );

        fireEvent.click(getByText("Launch for everyone"));
        expect(onLaunch).not.toHaveBeenCalled();

        fireEvent.change(getByLabelText(/Room code/), {
            target: { value: "WXYZ" },
        });
        fireEvent.click(getByText("Launch for everyone"));

        expect(onLaunch).toHaveBeenCalledWith({
            name: "PopSauce",
            url: "https://jklm.fun",
            roomCode: "WXYZ",
        });
    });

    it("direct-link preset requires a valid room link", () => {
        const onLaunch = jest.fn();
        const { getByLabelText, getByText } = render(
            <ExternalGameForm
                preset={{
                    name: "Gartic Phone",
                    url: "https://garticphone.com",
                    needsRoomUrl: true,
                }}
                onLaunch={onLaunch}
                onCancel={jest.fn()}
            />,
            {},
        );

        fireEvent.change(getByLabelText(/Room link/), {
            target: { value: "not a url" },
        });
        fireEvent.click(getByText("Launch for everyone"));
        expect(onLaunch).not.toHaveBeenCalled();

        fireEvent.change(getByLabelText(/Room link/), {
            target: { value: "garticphone.com/?c=abc123" },
        });
        fireEvent.click(getByText("Launch for everyone"));

        expect(onLaunch).toHaveBeenCalledWith({
            name: "Gartic Phone",
            url: "https://garticphone.com",
            roomUrl: "https://garticphone.com/?c=abc123",
        });
    });
});
