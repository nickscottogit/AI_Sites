import { useState, useRef, useEffect, useCallback } from "react";
import { useLocation, Link } from "wouter";
import { Search, ArrowRight, MapPin, Folder, FileText, Layout, Lightbulb } from "lucide-react";
import { search, type SearchResult } from "@/lib/searchIndex";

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
  const [, navigate] = useLocation();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const hasResults = results.length > 0;
  const showNoResults = query.trim().length >= 2 && !hasResults;

  const handleSearch = useCallback((value: string) => {
    setQuery(value);
    setSelectedIndex(-1);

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
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  }, [isOpen, hasResults, selectedIndex, results, handleSelect]);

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

      <div className="flex justify-end mt-2">
        <Link
          href={query.trim() ? `/request?q=${encodeURIComponent(query.trim())}` : "/request"}
          className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm font-medium transition-colors"
          data-testid="link-request-feature"
        >
          <Lightbulb className="w-3.5 h-3.5" />
          Can't find it? Request it
        </Link>
      </div>

      {isOpen && (hasResults || showNoResults) && (
        <div className="absolute top-[calc(100%-1.5rem)] left-0 right-0 mt-2 rounded-xl bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border border-white/20 shadow-2xl overflow-hidden z-50" data-testid="search-dropdown">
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

          {(hasResults || showNoResults) && (
            <div className="border-t border-gray-200 dark:border-gray-700 px-4 py-3">
              <Link
                href={`/request?q=${encodeURIComponent(query.trim())}`}
                className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 font-semibold transition-colors"
                data-testid="link-request-from-dropdown"
              >
                <Lightbulb className="w-4 h-4" />
                {showNoResults
                  ? `Request "${query.trim()}" be added`
                  : "Not what you need? Request something"
                }
                <ArrowRight className="w-3.5 h-3.5 ml-auto" />
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
