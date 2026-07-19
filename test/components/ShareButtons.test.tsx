import React from "react";
import { render, fireEvent } from "../testUtils";
import ShareButtons from "../../components/party/ShareButtons";

describe("components/party/ShareButtons.tsx", () => {
    it("shows the party code and a QR code of the join url", () => {
        const { container, getByText } = render(
            <ShareButtons code="abcd" />,
            {},
        );

        expect(getByText("abcd")).toBeTruthy();

        // react-qr-code renders an svg
        const svg = container.querySelector("svg");
        expect(svg).toBeTruthy();
    });

    it("can hide and show the QR code", () => {
        const { container, getByText } = render(
            <ShareButtons code="abcd" />,
            {},
        );

        fireEvent.click(getByText("Hide QR"));
        expect(container.querySelector("svg")).toBeFalsy();

        fireEvent.click(getByText("Show QR"));
        expect(container.querySelector("svg")).toBeTruthy();
    });

    it("has a copy invite link button", () => {
        const { getByText } = render(<ShareButtons code="abcd" />, {});
        expect(getByText("Copy invite link")).toBeTruthy();
    });
});
