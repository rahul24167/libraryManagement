"use client"

import { useState } from "react"
import { type Book, comments, ratings, currentUser, books, borrowRecords } from "@/lib/store"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Star, BookOpen, User } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface BookDetailModalProps {
  book: Book | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function BookDetailModal({ book, open, onOpenChange }: BookDetailModalProps) {
  const [userRating, setUserRating] = useState(0)
  const [comment, setComment] = useState("")
  const { toast } = useToast()

  if (!book) return null

  const bookComments = comments.filter((c) => c.bookId === book.id)
  const userExistingRating = ratings.find((r) => r.bookId === book.id && r.userId === currentUser.id)

  // Check if user already borrowed a book
  const userActiveBorrow = borrowRecords.find((r) => r.borrowerId === currentUser.id && r.status === "active")

  const handleRating = (rating: number) => {
    if (userExistingRating) {
      toast({
        title: "Already Rated",
        description: "You have already rated this book.",
        variant: "destructive",
      })
      return
    }

    const newRating = {
      id: `rating-${Date.now()}`,
      bookId: book.id,
      userId: currentUser.id,
      rating,
      createdAt: new Date(),
    }
    ratings.push(newRating)

    // Update book average rating
    const bookRatings = ratings.filter((r) => r.bookId === book.id)
    const avgRating = bookRatings.reduce((sum, r) => sum + r.rating, 0) / bookRatings.length
    book.averageRating = avgRating
    book.totalRatings = bookRatings.length

    setUserRating(rating)
    toast({
      title: "Rating Submitted",
      description: `You rated this book ${rating} stars.`,
    })
  }

  const handleComment = () => {
    if (!comment.trim()) return

    const newComment = {
      id: `comment-${Date.now()}`,
      bookId: book.id,
      userId: currentUser.id,
      userName: currentUser.name,
      content: comment,
      createdAt: new Date(),
    }
    comments.push(newComment)

    setComment("")
    toast({
      title: "Comment Posted",
      description: "Your comment has been added.",
    })
  }

  const handleBorrow = () => {
    if (userActiveBorrow) {
      toast({
        title: "Already Borrowed",
        description: "You can only borrow one book at a time. Please return your current book first.",
        variant: "destructive",
      })
      return
    }

    if (book.availableCopies <= 0) {
      toast({
        title: "Not Available",
        description: "This book is currently out of stock.",
        variant: "destructive",
      })
      return
    }

    const borrowRecord = {
      id: `borrow-${Date.now()}`,
      bookId: book.id,
      borrowerType: "individual" as const,
      borrowerId: currentUser.id,
      borrowDate: new Date(),
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      status: "active" as const,
    }
    borrowRecords.push(borrowRecord)

    // Update available copies
    book.availableCopies -= 1
    const bookIndex = books.findIndex((b) => b.id === book.id)
    if (bookIndex !== -1) {
      books[bookIndex] = book
    }

    toast({
      title: "Book Borrowed",
      description: `You have borrowed "${book.title}". Due date: ${borrowRecord.dueDate.toLocaleDateString()}`,
    })

    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-balance">{book.title}</DialogTitle>
        </DialogHeader>

        <div className="grid md:grid-cols-[300px,1fr] gap-6">
          <div className="relative aspect-[3/4] bg-muted rounded-lg overflow-hidden">
            <Image src={book.coverUrl || "/placeholder.svg"} alt={book.title} fill className="object-cover" />
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <User className="w-4 h-4" />
                <span className="text-sm">Author</span>
              </div>
              <p className="font-semibold text-lg">{book.author}</p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <BookOpen className="w-4 h-4" />
                <span className="text-sm">Description</span>
              </div>
              <p className="text-sm leading-relaxed">{book.description}</p>
            </div>

            <div className="flex items-center gap-4 py-2">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-accent text-accent" />
                <span className="font-semibold">{book.averageRating.toFixed(1)}</span>
                <span className="text-sm text-muted-foreground">({book.totalRatings} ratings)</span>
              </div>
              <div className="h-4 w-px bg-border" />
              <div className="text-sm">
                <span className="font-medium">{book.availableCopies}</span>
                <span className="text-muted-foreground"> of {book.totalCopies} available</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <span className="text-sm text-muted-foreground">Price:</span>
              <span className="font-semibold text-lg">₹{book.price}</span>
            </div>

            <Button
              onClick={handleBorrow}
              className="w-full"
              disabled={book.availableCopies <= 0 || !!userActiveBorrow}
            >
              {userActiveBorrow
                ? "Already Borrowed a Book"
                : book.availableCopies <= 0
                  ? "Out of Stock"
                  : "Borrow Book"}
            </Button>
          </div>
        </div>

        <div className="border-t pt-6 mt-6">
          <h3 className="font-semibold mb-3">Rate This Book</h3>
          <div className="flex items-center gap-2 mb-6">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => handleRating(star)}
                disabled={!!userExistingRating}
                className="hover:scale-110 transition-transform disabled:cursor-not-allowed"
              >
                <Star
                  className={cn(
                    "w-8 h-8",
                    (userExistingRating ? userExistingRating.rating : userRating) >= star
                      ? "fill-accent text-accent"
                      : "text-muted-foreground",
                  )}
                />
              </button>
            ))}
            {userExistingRating && (
              <span className="text-sm text-muted-foreground ml-2">
                You rated this {userExistingRating.rating} stars
              </span>
            )}
          </div>

          <div className="space-y-3 mb-6">
            <Label htmlFor="comment">Add a Comment</Label>
            <Textarea
              id="comment"
              placeholder="Share your thoughts about this book..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
            />
            <Button onClick={handleComment} disabled={!comment.trim()}>
              Post Comment
            </Button>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Comments ({bookComments.length})</h3>
            {bookComments.length === 0 ? (
              <p className="text-sm text-muted-foreground">No comments yet. Be the first to comment!</p>
            ) : (
              <div className="space-y-3">
                {bookComments.map((c) => (
                  <div key={c.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">{c.userName}</span>
                      <span className="text-xs text-muted-foreground">{c.createdAt.toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm leading-relaxed">{c.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
