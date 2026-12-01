import Button from "@/components/Button";
import { CameraIcon, ImageIcon } from "@/components/Icons";
import useTranslation from "@/hooks/useTranslation";
import { useEffect, useRef, useState } from "react";

interface PhotoMenuProps {
  disabled: boolean;
  onTake: () => void;
  onChoose: () => void;
}

const itemClass =
  "flex w-full items-center gap-2 px-4 py-3 text-left font-bold hover:bg-surface-alt focus-ring";

export default function PhotoMenu({ disabled, onTake, onChoose }: PhotoMenuProps) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const pick = (action: () => void) => () => {
    setIsOpen(false);
    action();
  };

  return (
    <div ref={root} className="relative">
      <Button
        variant="secondary"
        disabled={disabled}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <CameraIcon />
        {t("chef.photo")}
      </Button>
      {isOpen && (
        <div
          role="menu"
          className="absolute bottom-full left-0 z-30 mb-2 grid min-w-56 border-3 border-line bg-surface text-ink shadow-hard-sm"
        >
          <button type="button" role="menuitem" className={itemClass} onClick={pick(onTake)}>
            <CameraIcon />
            {t("uploader.take")}
          </button>
          <button
            type="button"
            role="menuitem"
            className={`${itemClass} border-t-3 border-line`}
            onClick={pick(onChoose)}
          >
            <ImageIcon />
            {t("uploader.choose")}
          </button>
        </div>
      )}
    </div>
  );
}
