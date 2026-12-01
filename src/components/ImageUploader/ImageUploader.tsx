import useTranslation from "@/hooks/useTranslation";
import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import Button from "../Button";
import { CameraIcon, ImageIcon } from "../Icons";

interface Props {
  title: string;
  hint: string;
  onFile: (file: File) => void;
  disabled?: boolean;
}

export default function ImageUploader({ title, hint, onFile, disabled }: Props) {
  const { t } = useTranslation();
  const camera = useRef<HTMLInputElement>(null);
  const gallery = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const pick = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) onFile(file);
  };

  const drop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && !disabled) onFile(file);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        if (!disabled) setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={drop}
      aria-disabled={disabled || undefined}
      className={`grid justify-items-center gap-4 border-3 p-6 text-center text-ink transition-shadow duration-150 ${
        disabled
          ? "disabled-control"
          : isDragging
            ? "border-line bg-highlight shadow-hard-md"
            : "border-dashed border-line bg-surface hover:shadow-hard-xs"
      }`}
    >
      <span
        aria-hidden
        className="grid size-14 place-items-center border-3 border-line bg-primary text-on-primary [&_svg]:size-7"
      >
        <ImageIcon />
      </span>
      <div className="grid gap-1">
        <p className="font-display text-h4 font-bold">
          {isDragging ? t("uploader.drop_release") : title}
        </p>
        <p className="text-small font-medium text-ink-muted">{hint}</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button
          variant="primary"
          disabled={disabled}
          onClick={() => camera.current?.click()}
        >
          <CameraIcon />
          {t("uploader.take")}
        </Button>
        <Button
          variant="secondary"
          disabled={disabled}
          onClick={() => gallery.current?.click()}
        >
          {t("uploader.choose")}
        </Button>
      </div>
      <input
        ref={camera}
        type="file"
        accept="image/*"
        capture="environment"
        hidden
        onChange={pick}
      />
      <input ref={gallery} type="file" accept="image/*" hidden onChange={pick} />
    </div>
  );
}
