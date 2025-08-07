import { Input } from "@/components/ui/input";
import { servicesList } from "@/data/servicesList";
import { Search } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const SearchBar: React.FC = () => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<
    { title: string; link: string }[]
  >([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionsRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.trim()) {
      const filtered = servicesList.filter((service) =>
        service.title.toLowerCase().includes(query.trim().toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSuggestionClick = (link: string) => {
    setShowSuggestions(false);
    setQuery("");
    navigate(link);
  };

  return (
    <div className="relative flex-grow" style={{ overflow: "visible" }}>
      <div className="absolute inset-y-0 left-0 flex items-center pl-6 pointer-events-none">
        <Search className="w-6 h-6 text-apple-gray-400" />
      </div>
      <Input
        type="search"
        placeholder="Search for legal services or professionals..."
        className="pl-16 py-5 text-lg border-apple-gray-200 rounded-2xl focus-visible:ring-apple-blue shadow-md h-16"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoComplete="off"
        style={{ fontSize: "1.25rem", height: "4rem" }}
      />
      {showSuggestions && (
        <div
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-2xl shadow-2xl z-[9999] max-h-96 overflow-y-auto mt-2"
        >
          {suggestions.length > 0 ? (
            suggestions.map((suggestion, idx) => (
              <div
                key={suggestion.link}
                className={
                  "px-6 py-4 text-lg cursor-pointer transition-colors flex items-center " +
                  "hover:bg-blue-50 hover:text-blue-700 " +
                  (idx !== suggestions.length - 1
                    ? "border-b border-gray-100"
                    : "")
                }
                onClick={() => handleSuggestionClick(suggestion.link)}
              >
                <span className="font-medium flex-1">{suggestion.title}</span>
                <span className="text-xs text-blue-400 ml-2">Go →</span>
              </div>
            ))
          ) : (
            <div className="px-6 py-4 text-gray-500 text-center text-lg">
              No services found.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
