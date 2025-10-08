"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { useAuth } from "@/components/auth-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { books } from "@/lib/store"

export default function AdminPage() {
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [category, setCategory] = useState("")
  const [price, setPrice] = useState<number | "">("")
  const [coverUrl, setCoverUrl] = useState("")
  const [description, setDescription] = useState("")

  useEffect(() => {
    if (user && user.role !== "admin") {
      router.replace("/")
    }
  }, [user, router])

  if (!user || user.role !== "admin") {
    return null
  }

  const onAddBook = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !author.trim() || !category.trim() || !description.trim()) return
    const priceNum = typeof price === "number" ? price : Number.parseFloat(String(price || 0))
    const newBook = {
      id: `${Date.now()}`,
      title: title.trim(),
      author: author.trim(),
      description: description.trim(),
      category: category.trim(),
      coverUrl: coverUrl || "/book-cover-placeholder.png",
      price: Number.isFinite(priceNum) ? Math.max(0, priceNum) : 0,
      totalCopies: 3,
      availableCopies: 3,
      averageRating: 0,
      totalRatings: 0,
    }
    books.unshift(newBook)
    toast({ title: "Book Added", description: `"${newBook.title}" is now available in the catalog.` })
    setTitle("")
    setAuthor("")
    setCategory("")
    setPrice("")
    setCoverUrl("")
    setDescription("")
    router.push("/")
  }

  return (
    <>
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-balance">Admin — Add New Book</h1>
          <p className="text-muted-foreground">
            Provide book details below. Each new title is created with 3 total copies by default.
          </p>
        </div>

        <Card className="max-w-3xl">
          <CardHeader>
            <CardTitle>New Book</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={onAddBook} className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Book title" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="author">Author</Label>
                <Input id="author" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Author" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="e.g., Fiction"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price (₹)</Label>
                <Input
                  id="price"
                  type="number"
                  min="0"
                  value={price}
                  onChange={(e) => setPrice(e.target.value === "" ? "" : Number(e.target.value))}
                  placeholder="500"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="coverUrl">Cover Image URL (optional)</Label>
                <Input
                  id="coverUrl"
                  value={coverUrl}
                  onChange={(e) => setCoverUrl(e.target.value)}
                  placeholder="https://example.com/cover.jpg"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={5}
                  placeholder="Brief description of the book..."
                />
              </div>
              <div className="md:col-span-2">
                <Button type="submit" className="w-full">
                  Add Book
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </>
  )
}
