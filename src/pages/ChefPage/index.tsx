import Button from "@/components/Button";
import useChefChat from "@/hooks/useChefChat";
import useTranslation from "@/hooks/useTranslation";
import MainLayout from "@/layout/MainLayout";
import Composer from "@/pages/ChefPage/Composer";
import { MAX_BYTES } from "@/pages/ChefPage/constants";
import MessageList from "@/pages/ChefPage/MessageList";
import type { PendingImage, UploadError } from "@/pages/ChefPage/types";
import UploadErrorMessage from "@/pages/ChefPage/UploadErrorMessage";
import { ALLOWED_TYPES } from "@/services/chef";
import { useEffect, useState } from "react";

export default function ChefPage() {
  const { t } = useTranslation();
  const { messages, isLoading, error, send, reset } = useChefChat();

  const [draft, setDraft] = useState("");
  const [image, setImage] = useState<PendingImage | null>(null);
  const [uploadError, setUploadError] = useState<UploadError | null>(null);

  useEffect(() => {
    const url = image?.url;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [image]);

  const hasMessages = messages.length > 0;

  useEffect(() => {
    if (hasMessages) {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
    }
  }, [hasMessages, messages.length, isLoading, error]);

  const onFile = (file: File) => {
    if (!ALLOWED_TYPES.includes(file.type)) return setUploadError("type");
    if (file.size > MAX_BYTES) return setUploadError("size");
    setUploadError(null);
    setImage({ file, url: URL.createObjectURL(file) });
  };

  const onSend = async () => {
    const sent = await send({ message: draft.trim() || undefined, image: image?.file });
    if (!sent) return;
    setDraft("");
    setImage(null);
  };

  const newConversation = () => {
    reset();
    setDraft("");
    setImage(null);
    setUploadError(null);
  };

  return (
    <MainLayout>
      <div className="mx-auto grid max-w-3xl gap-6">
        {hasMessages && (
          <div className="sticky top-[4.5rem] z-20 -mb-2 flex justify-end bg-bg py-2">
            <Button variant="ghost" onClick={newConversation}>
              {t("chef.new_chat")}
            </Button>
          </div>
        )}
        <MessageList messages={messages} isLoading={isLoading} error={error} />
        {uploadError && (
          <UploadErrorMessage error={uploadError} onRetry={() => setUploadError(null)} />
        )}
        <div className={hasMessages ? "sticky bottom-0 z-20 -mt-2 bg-bg pt-2 pr-1 pb-4" : ""}>
          <Composer
            draft={draft}
            image={image}
            disabled={isLoading}
            onDraftChange={setDraft}
            onFile={onFile}
            onRemoveImage={() => setImage(null)}
            onSend={onSend}
          />
        </div>
      </div>
    </MainLayout>
  );
}
