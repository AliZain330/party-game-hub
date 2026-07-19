import type { Server, Socket } from "socket.io";
import attachSocketHandlers from "../../server/socket";
import { initRocketCrab, newParty } from "../../server/rocketcrab";
import { GameStatus, PartyStatus, SocketEvent } from "../../types/enums";
import { ClientParty, RocketCrab, ServerGameLibrary } from "../../types/types";

jest.mock("../../config", () => ({
    getServerGameLibrary: (): ServerGameLibrary => ({
        categories: [],
        gameList: [
            {
                id: "instant",
                name: "Instant game",
                connectToGame: async () => ({
                    player: { url: "https://instant.example/room" },
                }),
            },
            { id: "direct", name: "Direct room game" },
            { id: "room-code", name: "Room code game" },
        ],
    }),
}));

class FakeSocket {
    listeners: Record<string, (value?: unknown) => void> = {};
    onceListeners: Record<string, () => void> = {};
    handshake = { headers: { host: "localhost" }, address: "127.0.0.1" };
    emit = jest.fn();
    join = jest.fn();
    disconnect = jest.fn();
    on = jest.fn((event: string, listener: (value?: unknown) => void) => {
        this.listeners[event] = listener;
        return this;
    });
    once = jest.fn((event: string, listener: () => void) => {
        this.onceListeners[event] = listener;
        return this;
    });
}

const partyCookie = (id: number, name: string): ClientParty =>
    ({ me: { id, name, isHost: id === 0 } }) as ClientParty;

const flush = async (): Promise<void> => {
    await Promise.resolve();
    await Promise.resolve();
};

describe("eight-player party session", () => {
    let rocketcrab: RocketCrab;
    let connect: (socket: Socket) => void;

    beforeEach(() => {
        rocketcrab = initRocketCrab();
        const io = {
            on: (_event: string, handler: (socket: Socket) => void) => {
                connect = handler;
            },
        } as unknown as Server;

        attachSocketHandlers(io, rocketcrab);
    });

    const join = (code: string, id: number, name = `Player ${id}`) => {
        const socket = new FakeSocket();
        connect(socket as unknown as Socket);
        socket.listeners[SocketEvent.JOIN_PARTY]({
            code,
            lastPartyState: partyCookie(id, name),
            reconnecting: false,
        });
        return socket;
    };

    it("keeps eight clients synchronized through integrated, link, code, and reconnect flows", async () => {
        const party = newParty({ rocketcrab, forceGameCode: "play" });
        const sockets = Array.from({ length: 8 }, (_, id) =>
            join(party.code, id),
        );

        expect(party.playerList).toHaveLength(8);
        expect(party.playerList.map(({ id }) => id)).toEqual([
            0, 1, 2, 3, 4, 5, 6, 7,
        ]);
        expect(
            sockets.every((socket) => socket.join.mock.calls[0][0] === "play"),
        ).toBe(true);

        // An integrated game waits for the host's loaded signal, then every
        // connected party member receives the same session URL.
        sockets[0].listeners[SocketEvent.GAME_START]("instant");
        await flush();
        expect(party.status).toBe(PartyStatus.ingame);
        expect(party.gameState.status).toBe(GameStatus.waitingforhost);
        expect(party.gameState.connectedGame.player.url).toBe(
            "https://instant.example/room",
        );
        sockets[0].onceListeners[SocketEvent.HOST_GAME_LOADED]();
        expect(party.gameState.status).toBe(GameStatus.inprogress);

        sockets[0].listeners[SocketEvent.GAME_EXIT]();
        expect(party.status).toBe(PartyStatus.party);
        expect(party.gameState.connectedGame).toBeUndefined();

        // Direct-room-link handoff is shared with all eight players.
        sockets[0].listeners[SocketEvent.GAME_SELECT]("direct");
        sockets[0].listeners[SocketEvent.START_EXTERNAL_GAME]({
            name: "Direct room game",
            url: "https://direct.example",
            roomUrl: "https://direct.example/room/abc",
        });
        expect(party.gameState.externalGame).toMatchObject({
            roomUrl: "https://direct.example/room/abc",
        });
        expect(party.status).toBe(PartyStatus.ingame);
        sockets[0].listeners[SocketEvent.GAME_EXIT]();

        // Room-code games retain both the code and their one-tap room URL.
        sockets[0].listeners[SocketEvent.GAME_SELECT]("room-code");
        sockets[0].listeners[SocketEvent.START_EXTERNAL_GAME]({
            name: "Room code game",
            url: "https://code.example",
            roomUrl: "https://code.example/ABC123",
            roomCode: "ABC123",
        });
        expect(party.gameState.externalGame).toEqual({
            name: "Room code game",
            url: "https://code.example",
            roomUrl: "https://code.example/ABC123",
            roomCode: "ABC123",
        });
        sockets[0].listeners[SocketEvent.GAME_EXIT]();
        expect(party.gameState.externalGame).toBeUndefined();

        // A regular player can refresh/rejoin with their stable player id.
        sockets[3].listeners[SocketEvent.DISCONNECT]();
        expect(party.playerList).toHaveLength(7);
        const rejoinedPlayer = join(party.code, 3);
        expect(rejoinedPlayer.emit).toHaveBeenCalledWith(
            SocketEvent.UPDATE,
            expect.objectContaining({ me: expect.objectContaining({ id: 3 }) }),
        );
        expect(party.playerList).toHaveLength(8);

        // If the host drops temporarily, the original host regains control on
        // return and can immediately launch a fresh session without stale data.
        sockets[0].listeners[SocketEvent.DISCONNECT]();
        expect(party.playerList.find(({ isHost }) => isHost).id).toBe(1);
        const returnedHost = join(party.code, 0);
        expect(party.playerList.find(({ isHost }) => isHost).id).toBe(0);
        returnedHost.listeners[SocketEvent.GAME_START]("instant");
        await flush();
        expect(party.gameState.externalGame).toBeUndefined();
        expect(party.gameState.connectedGame.player.url).toBe(
            "https://instant.example/room",
        );
    });
});
