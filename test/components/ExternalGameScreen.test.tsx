import React from "react";
import { render } from "../testUtils";
import ExternalGameScreen from "../../components/external/ExternalGameScreen";

describe("components/external/ExternalGameScreen.tsx", () => {
    const externalGame = {
        name: "Cool Game",
        url: "https://coolgame.com",
        roomUrl: "https://coolgame.com/room/abcd",
        roomCode: "abcd",
    };

    it("shows game name, room code, and join link", () => {
        const { getByText } = render(
            <ExternalGameScreen
                externalGame={externalGame}
                isHost={false}
                onExitGame={jest.fn()}
            />,
            {},
        );

        expect(getByText("Cool Game")).toBeTruthy();
        expect(getByText("abcd")).toBeTruthy();

        // the join button links to the room url (not the plain game url)
        // in a new tab
        const link = getByText("Join Game").closest("a");
        expect(link?.getAttribute("href")).toBe(externalGame.roomUrl);
        expect(link?.getAttribute("target")).toBe("_blank");
    });

    it("uses the game url if no room url is given", () => {
        const { getByText, queryByText } = render(
            <ExternalGameScreen
                externalGame={{ name: "Cool Game", url: externalGame.url }}
                isHost={false}
                onExitGame={jest.fn()}
            />,
            {},
        );

        const link = getByText("Join Game").closest("a");
        expect(link?.getAttribute("href")).toBe(externalGame.url);
        expect(queryByText("Room code:")).toBeFalsy();
    });

    it("only shows the exit button to the host", () => {
        const exitLabel = "End game & return everyone to party";

        const { queryByText, rerender } = render(
            <ExternalGameScreen
                externalGame={externalGame}
                isHost={false}
                onExitGame={jest.fn()}
            />,
            {},
        );
        expect(queryByText(exitLabel)).toBeFalsy();

        rerender(
            <ExternalGameScreen
                externalGame={externalGame}
                isHost={true}
                onExitGame={jest.fn()}
            />,
        );
        expect(queryByText(exitLabel)).toBeTruthy();
    });
});
