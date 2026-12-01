import EmptyState from "@/components/EmptyState";
import ErrorMessage from "@/components/ErrorMessage";
import type { ChatMessage } from "@/hooks/useChefChat";
import useTranslation from "@/hooks/useTranslation";
import MessageBubble from "@/pages/ChefPage/MessageBubble";
import Thinking from "@/pages/ChefPage/Thinking";

interface MessageListProps {
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
}

export default function MessageList({ messages, isLoading, error }: MessageListProps) {
  const { t } = useTranslation();

  if (messages.length === 0 && !isLoading && !error) {
    return <EmptyState title={t("chef.empty_title")} text={t("chef.empty_text")} />;
  }

  return (
    <div aria-live="polite" className="grid gap-4">
      {messages.map((message) => (
        <MessageBubble key={message.id} {...message} />
      ))}
      {isLoading && <Thinking />}
      {error && (
        <ErrorMessage
          code={t("chef.error_api_code")}
          title={t("chef.error_api_title")}
          text={error}
        />
      )}
    </div>
  );
}
