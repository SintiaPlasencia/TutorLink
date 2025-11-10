"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Search } from "lucide-react";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Button } from "./ui/button";

const API_URL = "http://localhost:3001";

export default function SearchBar({
  onSearch,
  initialQuery = "",
  initialCategory = "all",
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef(null);
  const debounceTimer = useRef(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch suggestions from API
  const fetchSuggestions = useCallback(
    async (searchQuery) => {
      if (!searchQuery || searchQuery.trim().length < 2) {
        setSuggestions([]);
        setShowDropdown(false);
        return;
      }

      setLoading(true);
      try {
        const params = new URLSearchParams();
        params.append("query", searchQuery.trim());
        if (category && category !== "all") {
          params.append("category", category);
        }

        const response = await fetch(
          `${API_URL}/api/vp-search?${params.toString()}`
        );

        if (response.ok) {
          const data = await response.json();
          setSuggestions(data.data || []);
          setShowDropdown(true);
        }
      } catch (error) {
        console.error("Error fetching suggestions:", error);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    },
    [category]
  );

  // Debounced search
  const handleQueryChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setSelectedIndex(-1);

    // Clear existing timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Set new timer for debounced search (dropdown only)
    debounceTimer.current = setTimeout(() => {
      fetchSuggestions(value);
    }, 300);
  };

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    if (query.trim().length >= 2) {
      fetchSuggestions(query);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowDropdown(false);
    onSearch(query, category);
  };

  const handleSuggestionClick = (suggestion) => {
    const searchText = suggestion.course_code || suggestion.title || "";
    setQuery(searchText);
    setShowDropdown(false);
    onSearch(searchText, category);
  };

  const handleKeyDown = (e) => {
    if (!showDropdown || suggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === "Enter" && selectedIndex >= 0) {
      e.preventDefault();
      handleSuggestionClick(suggestions[selectedIndex]);
    } else if (e.key === "Escape") {
      setShowDropdown(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-3" ref={searchRef}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Select value={category} onValueChange={handleCategoryChange}>
          <SelectTrigger className="w-full sm:w-[220px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            <SelectItem value="CSC">Computer Science (CSC)</SelectItem>
            <SelectItem value="MATH">Mathematics (MATH)</SelectItem>
            <SelectItem value="BIOL">Biology (BIOL)</SelectItem>
          </SelectContent>
        </Select>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground z-10" />
          <Input
            type="text"
            placeholder="Search for courses or topics..."
            value={query}
            onChange={handleQueryChange}
            onKeyDown={handleKeyDown}
            onFocus={() => {
              if (suggestions.length > 0) setShowDropdown(true);
            }}
            className="pl-10"
            autoComplete="off"
          />

          {/* Dropdown */}
          {showDropdown && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-background border border-border rounded-lg shadow-lg max-h-[400px] overflow-y-auto z-50">
              {loading ? (
                <div className="p-4 text-sm text-muted-foreground text-center">
                  Searching...
                </div>
              ) : suggestions.length > 0 ? (
                <div className="py-2">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={suggestion.id || index}
                      type="button"
                      onClick={() => handleSuggestionClick(suggestion)}
                      className={`w-full px-4 py-3 text-left hover:bg-accent transition-colors flex items-start gap-3 ${
                        selectedIndex === index ? "bg-accent" : ""
                      }`}
                    >
                      <Search className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          {suggestion.course_code && (
                            <span className="font-semibold text-foreground">
                              {suggestion.course_code}
                            </span>
                          )}
                          {suggestion.course_name && (
                            <span className="text-sm text-muted-foreground truncate">
                              {suggestion.course_name}
                            </span>
                          )}
                        </div>
                        {suggestion.title && (
                          <div className="text-sm text-foreground mt-1">
                            {suggestion.title}
                          </div>
                        )}
                        {suggestion.hourly_rate && (
                          <div className="text-xs text-muted-foreground mt-1">
                            ${suggestion.hourly_rate}/hr
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-sm text-muted-foreground text-center">
                  No results found
                </div>
              )}
            </div>
          )}
        </div>
        <Button type="submit" className="w-full sm:w-auto sm:px-8">
          Search
        </Button>
      </div>
    </form>
  );
}
