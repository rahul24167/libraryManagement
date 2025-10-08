"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { books } from "@/lib/store"
import { BookCard } from "@/components/book-card"
import type { Book } from "@/lib/store"
import { Navbar } from "@/components/navbar"

export default function HomePage() {
  const router = useRouter()
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)

  const handleBookClick = (book: Book) => {
    router.push(`/books/${book.id}`)
  }

  return (
    <>
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-balance">Explore Our Collection</h1>
          <p className="text-muted-foreground leading-relaxed">
            Browse through our diverse library of books. Click on any book to see details, rate, comment, and borrow.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {books.map((book) => (
            <BookCard key={book.id} book={book} onClick={() => handleBookClick(book)} />
          ))}
        </div>
      </main>
    </>
  )
}
