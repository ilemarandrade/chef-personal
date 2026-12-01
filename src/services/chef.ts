import imageCompression from "browser-image-compression";
import { api } from "./api";

export const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_BYTES = 4 * 1024 * 1024;
export const MAX_MESSAGE = 500;

const SKIP_BELOW = 1024 * 1024;

export async function optimizeImage(file: File) {
  if (file.size <= SKIP_BELOW) return file;
  const optimized = await imageCompression(file, {
    maxSizeMB: MAX_BYTES / 1024 / 1024,
    maxWidthOrHeight: 2048,
    initialQuality: 0.9,
    useWebWorker: true,
  });
  return optimized.size < file.size ? optimized : file;
}

interface ChatInput {
  message?: string;
  image?: File;
  threadId?: string;
}

export async function sendChat({ message, image, threadId }: ChatInput) {
  const body = new FormData();
  if (message) body.append("message", message);
  if (image) body.append("image", await optimizeImage(image));
  if (threadId) body.append("threadId", threadId);

  return api<{ threadId: string; reply: string }>("/chef/chat", {
    method: "POST",
    body,
  });
}
