import { instance } from "./BaseApi";

export type ChatRole = "user" | "assistant" | "system";
export type ChatMessageDto = { id: string; role: ChatRole; text: string; createdAt: string };

export const ChatApi = {
  createChat: () => instance.post<{ chatId: string }>("/chat"),

  sendMessage: (chatId: string, body: { role: ChatRole; text: string; parentId?: string }) =>
    instance.post<ChatMessageDto>(`/chat/${encodeURIComponent(chatId)}/messages`, body),

  poll: (chatId: string, cursor?: string, timeout = 30000, signal?: AbortSignal) =>
    instance.get<{ events: ChatMessageDto[]; cursor: string }>(
      `/chat/${encodeURIComponent(chatId)}/events`,
      { params: { cursor, timeout }, signal }
    ),
};
