"use client"

import { useEffect, useState } from "react"
import { borrowRecords, groups, Book } from "@/lib/store"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Calendar, AlertCircle } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useAuth } from "@/components/auth-provider"
import { BookCard } from "@/components/book-card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

export default function ReturnsPage() {
  const { user } = useAuth()
  const [books, setBooks] = useState<Book[]>([])
const [userName, setUserName] = useState("")
  const [remainingDays, setRemainingDays] = useState<number | 0>(0)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [modalMessage, setModalMessage] = useState("")
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [penalty, setPenalty] = useState(0)

  const showModal = (message: string, book?: Book) => {
    setModalMessage(message)
    setSelectedBook(book || null)
    setDialogOpen(true)
  }

  // Fetch user assigned books
  useEffect(() => {
  const storedName = localStorage.getItem("userName")
  if (storedName) setUserName(storedName)
    const penalty = async () => {
      const userId = localStorage.getItem("userId")
      const response = await fetch(`http://localhost:5000/api/getUserBook/${userId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      });

      if (response.status === 200) {
        const data = await response.json();
        
        console.log(data)
           if (data && data.length > 0) {
          console.log(data)
          const today = new Date()
          const createdAt = new Date(data[0].createdAt)
          const diffTime = today.getTime() - createdAt.getTime()
          const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
          const remaining = 30 - diffDays // 30-day borrow period
          console.log(remaining)
          setRemainingDays(remaining)
        }
        if(data  && data.length>0 ){console.log(data[0].penalty)
        setPenalty(data[0].penalty); }
      }
    };
    const fetchUserBooks = async () => {
        const userId = localStorage.getItem("userId")
        const response = await fetch(
          `http://localhost:5000/api/getUserAssignedBooks/${userId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("authToken")}`,
            },
          }
        )

        if (!response.ok) {
          const err = await response.json()
          showModal(err.error || "Failed to fetch books")
          return
        }

        const data = await response.json()
        console.log(data)
        setBooks(Array.isArray(data) ? data : [data]);
        console.log("book")
        console.log(data)
        // setUserBorrows(data.length)

        // Calculate remaining days for the first book
        // if (data && data.length > 0) {
        //   console.log(data)
        //   const today = new Date()
        //   const createdAt = new Date(data[0].createdAt)
        //   const diffTime = today.getTime() - createdAt.getTime()
        //   const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
        //   const remaining = 30 - diffDays // 30-day borrow period
        //   console.log(remaining)
        //   setRemainingDays(remaining)
        // }

      } 
    

    fetchUserBooks()
    penalty()

  }, [])

  const handleReturnBook = async () => {
    if (!selectedBook) return

    try {
      const userId = localStorage.getItem("userId")
      const bookId = selectedBook.id

      const response = await fetch("http://localhost:5000/api/returnBook", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
        body: JSON.stringify({ userId, bookId }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        alert(errorData.error || "Failed to return book")
        return
      }

      alert(`${selectedBook.title} returned successfully!`)
      setDialogOpen(false)
      window.location.reload()
    } catch (err) {
      console.error(err)
      alert("Something went wrong. Please try again.")
    }
  }

  return (
    <>
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-balance">Return Books</h1>
          <p className="text-muted-foreground leading-relaxed">
            Manage your borrowed books and return them on time to avoid fines.
          </p>
        </div>

        <Alert className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Fine Rules</AlertTitle>
          <AlertDescription className="text-sm space-y-1 mt-2">
            <div>• Missing/Not returned after deadline: <strong>200% of book price</strong></div>
            <div>• Late return: <strong>₹50 per extra day</strong></div>
            <div>• Small damage: <strong>10% of book price</strong></div>
            <div>• Large damage: <strong>50% of book price</strong></div>
          </AlertDescription>
            <AlertCircle className="h-6 w-4" />
          <AlertTitle className="text-red-600">Please Click on Book to Return</AlertTitle>
        </Alert>

        {!books ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <BookOpen className="w-16 h-16 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Active Borrows</h3>
              <p className="text-sm text-muted-foreground text-center">
                You don't have any books to return
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onClick={() => showModal("Ready to return?", book)}
              />
            ))} */}
                {Array.isArray(books) && books.map((book) => (
      <BookCard
        key={book.id}
        book={book}
        onClick={() => showModal("Ready to return?", book)}
      />
    ))}
          </div>
        )}

        {/* Modal */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Return Book</DialogTitle>
            </DialogHeader>
            <p>
              <span className="text-red-600 font-semibold">
                {remainingDays} days
              </span>{" "}
              remaining to return the book
            </p>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="bookTitle">Book Title</Label>
                <Input
                  id="bookTitle"
                  placeholder={selectedBook?.title || ""}
                  value={selectedBook?.title || ""}
                  disabled
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="userName">Borrower Name</Label>
                <Input
                  id="userName"
                  placeholder={userName}
                  disabled
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="penalty">Calculated Penalty</Label>
                <Input
                  id="penalty"
                  placeholder={penalty.toString()}
                  value={penalty}
                  disabled
                />
              </div>
            </div>
            <DialogDescription>{modalMessage}</DialogDescription>
            <div className="mt-4 flex justify-center">
              <Button onClick={handleReturnBook} className="w-full">
                Submit
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </>
  )
}
