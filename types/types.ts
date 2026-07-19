import {
    PartyStatus,
    GameStatus,
    GameIntegration,
    GameStatusFlag,
    RocketcrabMode,
} from "./enums";
import WebSocket from "ws";
import { Dispatch, SetStateAction } from "react";
import type { Socket } from "socket.io";

export const FINDER_ACTIVE_MS = 10 * 60 * 1000; // 10 minutes
export const MAX_CHAT_MSG_LEN = 100;
export const MAX_CHATS_OVERALL = 20;
export const MIN_MS_BETWEEN_MSGS = 1 * 1000; // 1 second
export const ENABLE_FILTER = true;

export type RocketCrab = {
    partyList: Array<Party>;
    isFinderActive: boolean;
    finderSubscribers: Array<Socket>;
    finderActiveDates?: FinderActiveDates;
};

export type FinderState = {
    isActive: boolean;
    publicPartyList: Array<ClientParty>;
    finderActiveDates: FinderActiveDates;
    subscriberCount: number;
};

export type FinderActiveDates = {
    lastStart: number;
    nextStart: number;
    nextWeekOfStarts: number[];
};

export type Party = CommonParty & {
    nextPlayerId: number;
};

export type ClientParty = CommonParty & {
    me?: Player;
    isFinderActive?: boolean;
};

type CommonParty = {
    status: PartyStatus;
    playerList: Array<Player>;
    code: string;
    uuid: string;
    selectedGameId: string;
    gameState: GameState;
    idealHostId: number;
    isPublic: boolean;
    createdAsPublic: boolean;
    publicEndDate?: number;
    chat: Array<ChatMessage>;
    bannedIPs: Array<string>;
    mode: RocketcrabMode;
};

export type Player = {
    id: number;
    name: string;
    socket?: Socket;
    isHost: boolean;
};

export type ClientGame = {
    id: string;
    name: string;
    author?: string;
    integrationCredit?: IntegrationCredit;
    basedOn?: BasedOn;
    description?: string;
    displayUrlText: string;
    displayUrlHref: string;
    donationUrlText?: string;
    donationUrlHref?: string;
    guideId?: string;
    guide?: string;
    guideUrl?: string;
    pictures?: Array<string>;
    category?: Array<string>;
    players?: string;
    showOn: Array<RocketcrabMode>;
    minPlayers?: number;
    maxPlayers?: number;
    renameParams?: Record<string, string>;

    // capability model. omitted integration means INTEGRATED (the classic
    // connectToGame flow); other levels launch via the external launcher.
    integration?: GameIntegration;
    status?: GameStatusFlag; // omitted means available
    featured?: boolean; // shown in the ⭐ Featured group at the top
    gameUrl?: string; // site players open, for non-integrated games
    needsRoomUrl?: boolean; // host must paste a room link (DIRECT_LINK)
    needsRoomCode?: boolean; // host must enter a room code (ROOM_CODE)
    // if set, a direct join link is built from the room code the host
    // entered, e.g. "https://jklm.fun/{code}" — players get one-tap join
    roomUrlTemplate?: string;
    instructions?: string; // host setup instructions

    // capability/audit metadata, shown in the game detail screen
    mobileFriendly?: boolean;
    freeToPlay?: boolean;
    requiresAccount?: boolean;
    supportsAutomaticRoomCreation?: boolean;
    supportsPlayerName?: boolean;
    supportsHostDetection?: boolean;
    supportsIframe?: boolean;
};

export type BasedOn = {
    game: string;
    author?: string;
    link?: string;
    bggId?: number;
};

export type IntegrationCredit = {
    name: string;
    link?: string;
    improved?: boolean;
};

export type ServerGame = ClientGame & {
    // only INTEGRATED games have one; external-launcher games don't
    connectToGame?: () => Promise<ConnectedGame>;
};

export type ConnectedGame = {
    player: ConnectedGameURL;
    host?: Partial<ConnectedGameURL>; // this just makes the url optional for host
};

export type ConnectedGameURL = {
    url: string;
    customQueryParams?: Record<string, string>;
    afterQueryParams?: string;
};

export type GameCategory = {
    id: string;
    name: string;
    color: string;
    backgroundColor: string;
};

export type ClientGameLibrary = {
    categories: Array<GameCategory>;
    gameList: Array<ClientGame>;
};

export type ServerGameLibrary = {
    categories: Array<GameCategory>;
    gameList: Array<ServerGame>;
};

export type GameState = {
    status: GameStatus;
    error?: string;
    connectedGame?: ConnectedGame;
    externalGame?: ExternalGame;
};

// a game launched manually by the host that is not part of the game
// library. players get a "Game Ready" screen with a link (and room code,
// if any) instead of an iframe.
export type ExternalGame = {
    name: string;
    url: string;
    roomUrl?: string;
    roomCode?: string;
};

export type JoinPartyResponse = {
    code: string;
    lastPartyState: ClientParty;
    reconnecting: boolean;
};

export type PromiseWebSocket = WebSocket & {
    onOpen: () => Promise<void>;
    onMessage: () => Promise<string>;
    untilMessage: (msgChecker: (msg: string) => boolean) => Promise<string>;
};

export type MenuButton = {
    label: string;
    hostOnly: boolean;
    onClick: () => void;
    badgeCount?: number;
    hide?: boolean;
};

export type LibraryState = {
    selectedCategory: string;
    setSelectedCategory: Dispatch<SetStateAction<string>>;
    search: string;
    setSearch: Dispatch<SetStateAction<string>>;
};

export type ChatMessage = {
    playerId: number;
    playerName: string;
    message: string;
    date: number;
};
