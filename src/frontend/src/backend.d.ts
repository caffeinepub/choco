import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type UserId = string;
export type Timestamp = bigint;
export type ChatId = string;
export interface Chat {
    id: ChatId;
    participants: Array<UserId>;
    isGroup: boolean;
    name: string;
    lastMessage?: string;
}
export type MessageId = string;
export type PostId = string;
export interface Post {
    id: PostId;
    userId: UserId;
    imageUrl: string;
    timestamp: Timestamp;
    caption: string;
    commentsCount: bigint;
    likesCount: bigint;
}
export type StoryId = string;
export interface User {
    id: UserId;
    bio: string;
    username: string;
    displayName: string;
    followersCount: bigint;
    isOnline: boolean;
    avatarUrl: string;
    followingCount: bigint;
}
export interface Story {
    id: StoryId;
    userId: UserId;
    seenBy: Array<UserId>;
    imageUrl: string;
    timestamp: Timestamp;
}
export interface Message {
    id: MessageId;
    status: MessageStatus;
    text: string;
    timestamp: Timestamp;
    chatId: ChatId;
    senderId: UserId;
}
export enum MessageStatus {
    read = "read",
    sent = "sent",
    delivered = "delivered"
}
export interface backendInterface {
    getChats(): Promise<Array<Chat>>;
    getMessages(chatId: ChatId): Promise<Array<Message>>;
    getPosts(): Promise<Array<Post>>;
    getStories(): Promise<Array<Story>>;
    getUsers(): Promise<Array<User>>;
    ping(): Promise<string>;
}
