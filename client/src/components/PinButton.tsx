import { Bookmark } from "lucide-react";
import { usePinned, type PinnedItem } from "@/context/pinned-context";

type Props = {
  item: Omit<PinnedItem, "pinnedAt">;
  className?: string;
};

export function PinButton({ item, className = "" }: Props) {
  const { isPinned, toggle } = usePinned();
  const saved = isPinned(item.id);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(item);
      }}
      data-testid={`pin-${item.id}`}
      title={saved ? "Remove from My Saved" : "Save to My Profile"}
      aria-label={saved ? "Remove from My Saved" : "Save to My Profile"}
      className={`inline-flex items-center justify-center w-8 h-8 rounded-xl transition-all
        ${saved
          ? "bg-primary text-primary-foreground shadow-sm"
          : "bg-background/80 text-muted-foreground border border-border hover:bg-primary/10 hover:text-primary hover:border-primary/30"
        } ${className}`}
    >
      <Bookmark className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
    </button>
  );
}
