"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { DocumentCard } from "@/components/document-card"
import { searchKnowledgeBase, type DocumentEntry } from "@/lib/knowledge-base"

export default function Home() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<DocumentEntry[]>([])
  const [searched, setSearched] = useState(false)

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      setSearched(false)
      return
    }

    const searchResults = searchKnowledgeBase(query)
    setResults(searchResults)
    setSearched(true)
  }, [query])

  const handleSearch = () => {
    if (!query.trim()) return
    const searchResults = searchKnowledgeBase(query)
    setResults(searchResults)
    setSearched(true)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6 text-center">
          {/* Title removed */}
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Case Knowledge Retrieval</h1>
        </div>
      </header>

      {/* Search Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-3xl">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by state and claim type (e.g., 'flood florida')..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className="h-12 pl-10 text-base"
              />
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="mx-auto mt-12 max-w-5xl">
          {searched && (
            <div className="mb-6">
              <h2 className="text-2xl font-semibold">
                {results.length === 0 ? "No Results Found" : `Found ${results.length} Relevant Documents`}
              </h2>
            </div>
          )}

          <div className="space-y-6">
            {results.map((document, index) => (
              <DocumentCard key={index} document={document} />
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 border-t bg-card">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Case Knowledge Retrieval</p>
        </div>
      </footer>
    </div>
  )
}
