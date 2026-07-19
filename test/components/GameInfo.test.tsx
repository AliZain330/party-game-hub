import React from "react";
import { render } from "../testUtils";
import GameInfo from "../../components/detail/GameInfo";
import { ClientGame } from "../../types/types";

const game = (overrides: Partial<ClientGame> = {}): ClientGame =>
    ({
        id: "test-game",
        name: "Test Game",
        author: "Original Game Author",
        displayUrlText: "example.com",
        displayUrlHref: "https://example.com",
        showOn: [],
        ...overrides,
    }) as ClientGame;

describe("components/detail/GameInfo.tsx", () => {
    it("keeps the game author and shows a linked integration credit", () => {
        const { container, getByText, getByRole } = render(
            <GameInfo
                game={game({
                    integrationCredit: {
                        name: "Ali Zain",
                        link: "https://github.com/AliZain330",
                    },
                })}
            />,
        );

        expect(container.textContent).toContain("Original Game Author");
        expect(getByText(/Integrated into/)).toBeTruthy();
        expect(
            getByRole("link", { name: "Ali Zain" }).getAttribute("href"),
        ).toBe("https://github.com/AliZain330");
    });

    it("uses the improved wording when a credit marks an improvement", () => {
        const { getByText } = render(
            <GameInfo
                game={game({
                    integrationCredit: {
                        name: "Ali Zain",
                        improved: true,
                    },
                })}
            />,
        );

        expect(getByText(/Integration improved by/)).toBeTruthy();
    });
});
