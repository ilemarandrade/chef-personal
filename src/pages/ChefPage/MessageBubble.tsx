import type { ChatMessage } from "@/hooks/useChefChat";

export default function MessageBubble({ role, text, imageUrl }: ChatMessage) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`grid max-w-[85%] min-w-0 gap-3 border-3 border-line p-4 shadow-hard-sm ${
          isUser ? "bg-primary text-on-primary" : "bg-surface text-ink"
        }`}
      >
        {imageUrl && (
          <img
            src={imageUrl}
            alt=""
            className="max-h-64 w-full border-3 border-line object-cover"
          />
        )}
        {text && <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{text}</p>}
      </div>
    </div>
  );
}
