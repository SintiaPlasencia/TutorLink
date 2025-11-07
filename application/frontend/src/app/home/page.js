"use client";

import { useState, useEffect } from "react";
import SearchBar from "@/components/SearchBar";
import { ItemGrid } from "@/components/ItemGrid";
import { Button } from "@/components/ui/button";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [tutorPosts, setTutorPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch tutor posts on initial load and when search changes
  useEffect(() => {
    fetchTutorPosts(searchQuery, selectedCategory);
  }, []); // Only on mount - search is handled separately

  const fetchTutorPosts = async (query, category) => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      if (query && query.trim()) {
        params.append("query", query.trim());
      }
      if (category && category !== "all") {
        params.append("category", category);
      }

      const url = `${API_URL}/api/vp-search${
        params.toString() ? `?${params.toString()}` : ""
      }`;
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch tutor posts");
      }

      const data = await response.json();
      setTutorPosts(data.data || []);
    } catch (err) {
      console.error("Error fetching tutor posts:", err);
      setError(err.message);
      setTutorPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query, category) => {
    setSearchQuery(query);
    setSelectedCategory(category);
    fetchTutorPosts(query, category);
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-12 border-b border-border pb-8">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="mb-2 text-sm text-muted-foreground">
                CSC 648 • Fall 2025 • Team 1
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-foreground">
                SFSU Tutoring Marketplace
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Find peer tutors for your SFSU courses
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">Log in</Button>
              <Button>Sign up</Button>
            </div>
          </div>
        </header>

        {/* Search Section */}
        <div className="mb-8">
          <SearchBar
            onSearch={handleSearch}
            initialQuery={searchQuery}
            initialCategory={selectedCategory}
          />
        </div>

        {/* Results Count */}
        <div className="mb-6">
          {loading ? (
            <p className="text-sm text-muted-foreground">Loading...</p>
          ) : error ? (
            <p className="text-sm text-red-500">Error: {error}</p>
          ) : (
            <p className="text-sm text-muted-foreground">
              {tutorPosts.length} {tutorPosts.length === 1 ? "tutor" : "tutors"}{" "}
              found
            </p>
          )}
        </div>

        {/* Items Grid */}
        {!loading && !error && <ItemGrid items={tutorPosts} />}
      </div>
    </main>
  );
}
