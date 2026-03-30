import { useState, useRef, useEffect, useCallback } from "react";
import { useLocation } from "wouter";
import { Search, ArrowRight, Lightbulb, MapPin, Folder, FileText, Layout, Loader2, CheckCircle2 } from "lucide-react";
import { search, type SearchResult } from "@/lib/searchIndex";
import { apiRequest } from "@/lib/queryClient";

const TYPE_ICONS: Record<string, typeof Search> = {
  topic: Folder,
  subcategory: FileText,
  resource: MapPin,
  page: Layout,
};

const TYPE_LABELS: Record<string, string> = {
  topic: "Category",
  subcategory: "Section",
  resource: "Resource",
  page: "Page",
};

export function HeroSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [requestState, setRequestState] = useState<"idle" | "submitting" | "submitted" | "error">("idle");
  const [, navigate] = useLocation();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const hasResults = results.length > 0;
  const showNoResults = query.trim().length >= 2 && !hasResults;

  const handleSearch = useCallback((value: string) => {
    setQuery(value);
    setSelectedIndex(-1);
    setRequestState("idle");

    if (value.trim().length >= 2) {
      const searchResults = search(value);
      setResults(searchResults);
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, []);

  const handleSelect = useCallback((result: SearchResult) => {
    setIsOpen(false);
    setQuery("");
    navigate(result.path);
  }, [navigate]);

  const handleSubmitRequest = useCallback(async () => {
    if (requestState !== "idle" || !query.trim()) return;
    setRequestState("submitting");
    try {
      await apiRequest("POST", "/api/feature-request", { query: query.trim() });
      setRequestState("submitted");
    } catch {
      setRequestState("error");
    }
  }, [query, requestState]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!isOpen) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const maxIndex = hasResults ? results.length - 1 : 0;
      setSelectedIndex(prev => Math.min(prev + 1, maxIndex));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(prev => Math.max(prev - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (hasResults && selectedIndex >= 0 && selectedIndex < results.length) {
        handleSelect(results[selectedIndex]);
      } else if (showNoResults) {
        handleSubmitRequest();
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  }, [isOpen, hasResults, selectedIndex, results, showNoResults, handleSelect, handleSubmitRequest]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} className="relative z-50 w-full max-w-xl animate-fade-in-down mb-8" style={{ animation: "fade-in-down 0.8s ease-out forwards" }}>
      <div className="relative flex items-center">
        <Search className="absolute left-4 w-5 h-5 text-white/60 pointer-events-none" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => { if (query.trim().length >= 2) setIsOpen(true); }}
          onKeyDown={handleKeyDown}
          placeholder="A local help guide for Cambridge, MD residents"
          className="w-full pl-12 pr-24 py-3 rounded-xl bg-white/10 backdrop-blur-md border-2 border-white/30 text-white placeholder-white/50 text-base focus:outline-none focus:border-white/60 focus:bg-white/15 transition-all"
          autoComplete="off"
          data-testid="hero-search"
        />
        <button
          type="button"
          onClick={() => {
            if (hasResults && results.length > 0) {
              handleSelect(results[0]);
            }
          }}
          className="absolute right-2 px-4 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white/90 text-sm font-bold transition-colors"
          data-testid="hero-search-button"
        >
          Search
        </button>
      </div>

      {isOpen && (hasResults || showNoResults) && (
        <div className="absolute top-full left-0 right-0 mt-2 rounded-xl bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border border-white/20 shadow-2xl overflow-hidden z-50" data-testid="search-dropdown">
          {hasResults && (
            <ul className="py-2 max-h-80 overflow-y-auto">
              {results.map((result, index) => {
                const Icon = TYPE_ICONS[result.type] || Search;
                return (
                  <li key={`${result.label}-${result.path}`}>
                    <button
                      onClick={() => handleSelect(result)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                        index === selectedIndex
                          ? "bg-primary/10 dark:bg-primary/20"
                          : "hover:bg-gray-100 dark:hover:bg-gray-800"
                      }`}
                      data-testid={`search-result-${index}`}
                    >
                      <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">
                          {result.label}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                          {TYPE_LABELS[result.type]} · {result.description}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {showNoResults && (
            <div className="p-5 text-center">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Search className="w-5 h-5 text-gray-400" />
                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  No results found for "<span className="font-bold">{query}</span>"
                </p>
              </div>
              {requestState === "submitted" ? (
                <div className="flex items-center justify-center gap-2 text-green-600 dark:text-green-400" data-testid="text-request-success">
                  <CheckCircle2 className="w-5 h-5" />
                  <p className="text-sm font-medium">
                    Thanks! We've noted your request.
                  </p>
                </div>
              ) : requestState === "error" ? (
                <div className="flex items-center justify-center gap-2 text-amber-600 dark:text-amber-400" data-testid="text-request-error">
                  <CheckCircle2 className="w-5 h-5" />
                  <p className="text-sm font-medium">
                    Thanks for letting us know! We'll look into adding this.
                  </p>
                </div>
              ) : (
                <button
                  onClick={handleSubmitRequest}
                  disabled={requestState === "submitting"}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary text-sm font-semibold transition-colors disabled:opacity-50"
                  data-testid="button-request-feature"
                >
                  {requestState === "submitting" ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Lightbulb className="w-4 h-4" />
                  )}
                  I'd like this to be available in the future
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
