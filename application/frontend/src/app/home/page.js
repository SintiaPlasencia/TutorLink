"use client";

import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import { ItemGrid } from "@/components/ItemGrid";

const mockItems = [
  {
    id: 1,
    name: "CSC 210 - Data Structures Tutoring",
    category: "computer-science",
    description: "Expert help with arrays, linked lists, trees, and algorithms",
  },
  {
    id: 2,
    name: "MATH 226 - Calculus II Support",
    category: "mathematics",
    description: "Integration techniques, series, and differential equations",
  },
  {
    id: 3,
    name: "BIOL 240 - General Biology Tutor",
    category: "science",
    description: "Cell biology, genetics, and evolution concepts",
  },
  {
    id: 4,
    name: "CSC 415 - Operating Systems Help",
    category: "computer-science",
    description: "Process management, memory, and file systems",
  },
  {
    id: 5,
    name: "ECON 101 - Microeconomics Tutoring",
    category: "business",
    description: "Supply and demand, market structures, and consumer theory",
  },
  {
    id: 6,
    name: "PHYS 220 - Physics Fundamentals",
    category: "science",
    description: "Mechanics, thermodynamics, and waves",
  },
  {
    id: 7,
    name: "CSC 648 - Software Engineering",
    category: "computer-science",
    description: "Agile development, testing, and project management",
  },
  {
    id: 8,
    name: "ACCT 100 - Financial Accounting",
    category: "business",
    description: "Balance sheets, income statements, and financial analysis",
  },
  {
    id: 9,
    name: "CHEM 115 - General Chemistry",
    category: "science",
    description: "Atomic structure, bonding, and chemical reactions",
  },
  {
    id: 10,
    name: "MATH 301 - Linear Algebra",
    category: "mathematics",
    description: "Matrices, vector spaces, and eigenvalues",
  },
  {
    id: 11,
    name: "CSC 413 - Software Development",
    category: "computer-science",
    description: "Object-oriented design and programming patterns",
  },
  {
    id: 12,
    name: "STAT 250 - Applied Statistics",
    category: "mathematics",
    description: "Probability, hypothesis testing, and regression",
  },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [filteredItems, setFilteredItems] = useState(mockItems);

  const handleSearch = (query, category) => {
    setSearchQuery(query);
    setSelectedCategory(category);

    let results = mockItems;

    // Filter by category
    if (category !== "all") {
      results = results.filter((item) => item.category === category);
    }

    // Filter by search query
    if (query.trim()) {
      results = results.filter(
        (item) =>
          item.name.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase())
      );
    }

    setFilteredItems(results);
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-12 border-b border-border pb-8">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            SFSU Tutoring Marketplace
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Find peer tutors for your SFSU courses
          </p>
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
          <p className="text-sm text-muted-foreground">
            {filteredItems.length}{" "}
            {filteredItems.length === 1 ? "item" : "items"} found
          </p>
        </div>

        {/* Items Grid */}
        <ItemGrid items={filteredItems} />
      </div>
    </main>
  );
}
