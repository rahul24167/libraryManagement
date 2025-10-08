"use client"

import { borrowRecords, books, groups } from "@/lib/store"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { BookOpen, Calendar, AlertCircle } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useAuth } from "@/components/auth-provider"

export default function ReturnsPage() {
  const { user } = useAuth()
  const { toast } = useToast()

  const userGroupIds = user ? groups.filter((g) => g.members.includes(user.id)).map((g) => g.id) : []

  const userBorrows = user
    ? borrowRecords.filter(
        (r) =>
          r.status === "active" &&
          ((r.borrowerType === "individual" && r.borrowerId === user.id) ||
            (r.borrowerType === "group" && userGroupIds.includes(r.borrowerId))),
      )
    : []

  const calculateFine = (borrow: (typeof borrowRecords)[0]) => {
    const now = new Date()
    const dueDate = new Date(borrow.dueDate)
    const book = books.find((b) => b.id === borrow.bookId)
    if (!book) return 0
    if (now > dueDate) {
      const daysLate = Math.ceil((now.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24))
      const missingFine = book.price * 2
      const lateFine = daysLate * 50
      return missingFine + lateFine
    }
    return 0
  }

  const handleReturn = (borrowId: string, condition: "good" | "small-damage" | "large-damage") => {
    const borrow = borrowRecords.find((r) => r.id === borrowId)
    if (!borrow) return
    const book = books.find((b) => b.id === borrow.bookId)
    if (!book) return

    let fine = calculateFine(borrow)
    if (condition === "small-damage") fine += book.price * 0.1
    else if (condition === "large-damage") fine += book.price * 0.5

    borrow.status = "returned"
    borrow.returnDate = new Date()

    book.availableCopies += 1
    const bookIndex = books.findIndex((b) => b.id === book.id)
    if (bookIndex !== -1) books[bookIndex] = book

    toast({
      title: "Book Returned",
      description:
        fine > 0 ? `Book returned. Total fine: ₹${fine.toFixed(2)}` : "Book returned successfully with no fine.",
      variant: fine > 0 ? "destructive" : "default",
    })
  }

  const getDaysRemaining = (dueDate: Date) => {
    const now = new Date()
    const due = new Date(dueDate)
    const diff = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    return diff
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
            <div>
              • Missing/Not returned after deadline: <strong>200% of book price</strong>
            </div>
            <div>
              • Late return: <strong>₹50 per extra day</strong>
            </div>
            <div>
              • Small damage: <strong>10% of book price</strong>
            </div>
            <div>
              • Large damage: <strong>50% of book price</strong>
            </div>
          </AlertDescription>
        </Alert>

        {userBorrows.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <BookOpen className="w-16 h-16 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Active Borrows</h3>
              <p className="text-sm text-muted-foreground text-center">You don't have any books to return</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {userBorrows.map((borrow) => {
              const book = books.find((b) => b.id === borrow.bookId)
              if (!book) return null
              const daysRemaining = getDaysRemaining(borrow.dueDate)
              const isOverdue = daysRemaining < 0
              const fine = calculateFine(borrow)

              return (
                <Card key={borrow.id} className={isOverdue ? "border-destructive" : ""}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-balance">{book.title}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {book.author} • {borrow.borrowerType === "group" ? "Group borrow" : "Individual borrow"}
                        </p>
                      </div>
                      <div
                        className={`text-sm font-medium ${isOverdue ? "text-destructive" : "text-muted-foreground"}`}
                      >
                        {isOverdue ? `${Math.abs(daysRemaining)} days overdue` : `${daysRemaining} days left`}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-6 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Borrowed:</span>
                        <span>{new Date(borrow.borrowDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Due:</span>
                        <span className={isOverdue ? "text-destructive font-medium" : ""}>
                          {new Date(borrow.dueDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {fine > 0 && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>Current fine: ₹{fine.toFixed(2)}</AlertDescription>
                      </Alert>
                    )}

                    <div className="flex gap-2">
                      <Button onClick={() => handleReturn(borrow.id, "good")} className="flex-1" variant="default">
                        Return (Good)
                      </Button>
                      <Button
                        onClick={() => handleReturn(borrow.id, "small-damage")}
                        className="flex-1"
                        variant="secondary"
                      >
                        Return (Small Damage)
                      </Button>
                      <Button
                        onClick={() => handleReturn(borrow.id, "large-damage")}
                        className="flex-1"
                        variant="destructive"
                      >
                        Return (Large Damage)
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </main>
    </>
  )
}
