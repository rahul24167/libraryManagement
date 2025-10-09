"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { BookCard } from "@/components/book-card"
import type { Book } from "@/lib/store"
import { Navbar } from "@/components/navbar"

export default function HomePage() {
  const router = useRouter()
  const [books, setBooks]= useState<Book[]>();
  useEffect(()=>{
    const fetchBooks=async()=>{
      try{
        const response =await fetch("http://localhost:5000/api/getBooks", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "authorization": `Bearer ${localStorage.getItem("authToken")}`
        },
        })
        if(response.status==200){
          const data = await response.json();
          setBooks(data)
        }
      }catch(error){
        alert("Something went wrong in getting books, please try again.");
      }

    }
    fetchBooks()

  },[])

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
          {books!=undefined &&books.length>0 && books.map((book) => (
            <BookCard key={book.id} book={book} onClick={() => handleBookClick(book)} />
          ))}
          
        </div>
      </main>
    </>
  )
}
