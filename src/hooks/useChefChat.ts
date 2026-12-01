import { sendChat } from "@/services/chef";
import { useCallback, useEffect, useRef, useState } from "react";

export interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  text: string;
  imageUrl?: string;
}

interface SendInput {
  message?: string;
  image?: File;
}

export default function useChefChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const threadId = useRef<string | undefined>(undefined);
  const requestId = useRef(0);
  const nextId = useRef(0);
  const imageUrls = useRef<string[]>([]);

  const revokeImages = () => {
    imageUrls.current.forEach((url) => URL.revokeObjectURL(url));
    imageUrls.current = [];
  };

  useEffect(
    () => () => {
      requestId.current++;
      revokeImages();
    },
    [],
  );

  const send = useCallback(async ({ message, image }: SendInput) => {
    const id = ++requestId.current;
    const userId = nextId.current++;
    const imageUrl = image ? URL.createObjectURL(image) : undefined;
    if (imageUrl) imageUrls.current.push(imageUrl);

    setError(null);
    setIsLoading(true);
    setMessages((prev) => [
      ...prev,
      { id: userId, role: "user", text: message ?? "", imageUrl },
    ]);

    try {
      const res = await sendChat({ message, image, threadId: threadId.current });
      if (id !== requestId.current) return false;
      threadId.current = res.threadId;
      setMessages((prev) => [
        ...prev,
        { id: nextId.current++, role: "assistant", text: res.reply },
      ]);
      return true;
    } catch (e) {
      if (id !== requestId.current) return false;
      setMessages((prev) => prev.filter((m) => m.id !== userId));
      if (imageUrl) {
        URL.revokeObjectURL(imageUrl);
        imageUrls.current = imageUrls.current.filter((url) => url !== imageUrl);
      }
      setError(e instanceof Error ? e.message : String(e));
      return false;
    } finally {
      if (id === requestId.current) setIsLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    requestId.current++;
    threadId.current = undefined;
    revokeImages();
    setMessages([]);
    setError(null);
    setIsLoading(false);
  }, []);

  return { messages, isLoading, error, send, reset };
}
