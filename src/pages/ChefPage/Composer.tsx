import Button from "@/components/Button";
import Panel from "@/components/Panel";
import useTranslation from "@/hooks/useTranslation";
import PhotoMenu from "@/pages/ChefPage/PhotoMenu";
import type { PendingImage } from "@/pages/ChefPage/types";
import { ALLOWED_TYPES, MAX_MESSAGE } from "@/services/chef";
import { useRef, type ChangeEvent, type KeyboardEvent } from "react";

interface ComposerProps {
  draft: string;
  image: PendingImage | null;
  disabled: boolean;
  onDraftChange: (value: string) => void;
  onFile: (file: File) => void;
  onRemoveImage: () => void;
  onSend: () => void;
}

export default function Composer({
  draft,
  image,
  disabled,
  onDraftChange,
  onFile,
  onRemoveImage,
  onSend,
}: ComposerProps) {
  const { t } = useTranslation();
  const fileInput = useRef<HTMLInputElement>(null);
  const cameraInput = useRef<HTMLInputElement>(null);
  const canSend = !disabled && (draft.trim() !== "" || image !== null);

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) onFile(file);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
    e.preventDefault();
    if (canSend) onSend();
  };

  return (
    <Panel variant="flat" className="grid gap-3 !p-3 !shadow-hard-md sm:!p-4">
      {image && (
        <div className="flex items-center gap-3">
          <img src={image.url} alt="" className="size-12 border-3 border-line object-cover" />
          <p className="min-w-0 flex-1 font-mono text-small font-semibold [overflow-wrap:anywhere]">
            {image.file.name}
          </p>
          <Button variant="secondary" disabled={disabled} onClick={onRemoveImage}>
            {t("chef.remove_photo")}
          </Button>
        </div>
      )}
      <label htmlFor="chat-message" className="sr-only">
        {t("chef.message")}
      </label>
      <textarea
        id="chat-message"
        rows={2}
        value={draft}
        maxLength={MAX_MESSAGE}
        disabled={disabled}
        placeholder={t("chef.message_placeholder")}
        onChange={(e) => onDraftChange(e.target.value)}
        onKeyDown={onKeyDown}
        className={`resize-none border-3 p-3 text-ink transition-shadow duration-150 placeholder:text-ink-muted ${
          disabled
            ? "disabled-control"
            : "border-line bg-surface hover:shadow-hard-xs focus:shadow-hard-sm focus:outline-3 focus:outline-offset-3 focus:outline-focus"
        }`}
      />
      <div className="flex items-center justify-between gap-3">
        <input
          ref={fileInput}
          type="file"
          accept={ALLOWED_TYPES.join(",")}
          className="sr-only"
          tabIndex={-1}
          onChange={onChange}
        />
        <input
          ref={cameraInput}
          type="file"
          accept={ALLOWED_TYPES.join(",")}
          capture="environment"
          className="sr-only"
          tabIndex={-1}
          onChange={onChange}
        />
        <PhotoMenu
          disabled={disabled}
          onTake={() => cameraInput.current?.click()}
          onChoose={() => fileInput.current?.click()}
        />
        <Button variant="primary" disabled={!canSend} onClick={onSend}>
          {t("chef.send")}
        </Button>
      </div>
    </Panel>
  );
}
