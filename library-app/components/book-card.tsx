"use client"

import type { Book } from "@/lib/store"
import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import Image from "next/image"

interface BookCardProps {
  book: Book
  onClick: () => void
}

export function BookCard({ book, onClick }: BookCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group" onClick={onClick}>
      <div className="relative aspect-[3/4] bg-muted">
        <Image
          src={book.coverUrl || "/placeholder.svg"}
          alt={book.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-balance line-clamp-2 mb-1">{book.title}</h3>
        <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-accent text-accent" />
            <span className="text-sm font-medium">{book.averageRating.toFixed(1)}</span>
            <span className="text-xs text-muted-foreground">({book.totalRatings})</span>
          </div>
          <div className="text-xs text-muted-foreground">
            {book.availableCopies}/{book.totalCopies} available
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
