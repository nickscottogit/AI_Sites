import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export type PinnedItem = {
  id: string;
  type: "topic" | "service" | "resource" | "submission";
  name: string;
  description?: string;
  phone?: string;
  address?: string;
  url?: string;
  links?: { label: string; url: string }[];
  topicId?: string;
  topicName?: string;
  subcategoryName?: string;
  pinnedAt: string;
};

const STORAGE_KEY = "cambridge_pinned_items";

function loadPinned(): PinnedItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function savePinned(items: PinnedItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

type PinnedContextType = {
  pinned: PinnedItem[];
  isPinned: (id: string) => boolean;
  toggle: (item: Omit<PinnedItem, "pinnedAt">) => void;
  remove: (id: string) => void;
};

const PinnedContext = createContext<PinnedContextType | null>(null);

export function PinnedProvider({ children }: { children: ReactNode }) {
  const [pinned, setPinned] = useState<PinnedItem[]>(loadPinned);

  const isPinned = useCallback(
    (id: string) => pinned.some((p) => p.id === id),
    [pinned]
  );

  const toggle = useCallback((item: Omit<PinnedItem, "pinnedAt">) => {
    setPinned((prev) => {
      let next: PinnedItem[];
      if (prev.find((p) => p.id === item.id)) {
        next = prev.filter((p) => p.id !== item.id);
      } else {
        next = [...prev, { ...item, pinnedAt: new Date().toISOString() }];
      }
      savePinned(next);
      return next;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setPinned((prev) => {
      const next = prev.filter((p) => p.id !== id);
      savePinned(next);
      return next;
    });
  }, []);

  return (
    <PinnedContext.Provider value={{ pinned, isPinned, toggle, remove }}>
      {children}
    </PinnedContext.Provider>
  );
}

export function usePinned() {
  const ctx = useContext(PinnedContext);
  if (!ctx) throw new Error("usePinned must be used within PinnedProvider");
  return ctx;
}
