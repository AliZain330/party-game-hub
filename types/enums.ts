export enum PartyStatus {
    loading = "loading",
    party = "party",
    ingame = "ingame",
}

export enum GameStatus {
    loading = "loading",
    inprogress = "inprogress",
    waitingforhost = "waitingforhost",
    error = "error",
}

export enum SocketEvent {
    CONNECT = "connect",
    DISCONNECT = "disconnect",
    RECONNECT = "reconnect",
    GAME_EXIT = "GAME_EXIT",
    GAME_SELECT = "GAME_SELECT",
    GAME_START = "GAME_START",
    HOST_GAME_LOADED = "HOST_GAME_LOADED",
    INVALID_NAME = "INVALID_NAME",
    INVALID_PARTY = "INVALID_PARTY",
    JOIN_PARTY = "JOIN_PARTY",
    NAME = "NAME",
    UPDATE = "UPDATE",
    FINDER_SUBSCRIBE = "FINDER_SUBSCRIBE",
    FINDER_UPDATE = "FINDER_UPDATE",
    CHAT_MESSAGE = "CHAT_MESSAGE",
    KICK_PLAYER = "KICK_PLAYER",
    SET_IS_PUBLIC = "SET_IS_PUBLIC",
    START_EXTERNAL_GAME = "START_EXTERNAL_GAME",
}

// how a game connects to a rocketcrab party. INTEGRATED games have a
// connectToGame() that creates the shared session automatically; the other
// levels launch through the external game launcher with host setup.
export enum GameIntegration {
    INTEGRATED = "integrated", // host clicks, session is created automatically
    DIRECT_LINK = "directLink", // host creates the room and pastes one link
    ROOM_CODE = "roomCode", // host creates the room and enters its code
    MANUAL = "manual", // host follows instructions, then shares link/code
}

export enum GameStatusFlag {
    AVAILABLE = "available",
    UNAVAILABLE = "unavailable", // hidden from the library, config preserved
}

export enum RocketcrabMode {
    MAIN = "MAIN", // will be shown on rocketcrab.com
    KIDS = "KIDS", // will be shown on kids.rocketcrab.com
    ALL = "ALL", //  do not use. for testing only.
}
