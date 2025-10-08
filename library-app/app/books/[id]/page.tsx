"use client";

import { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Star, BookOpen, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import {
  books,
  comments,
  ratings,
  borrowRecords,
  groups as groupsStore,
  type Book as BookType,
} from "@/lib/store";
import { useAuth } from "@/components/auth-provider";

export default function BookDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const { toast } = useToast();

  const book: BookType | undefined = useMemo(
    () => books.find((b) => b.id === params.id),
    [params.id]
  );

  const userGroups = useMemo(
    () => (user ? groupsStore.filter((g) => g.members.includes(user.id)) : []),
    [user]
  );

  const [borrowerType, setBorrowerType] = useState<"individual" | "group">(
    "individual"
  );
  const [selectedGroupId, setSelectedGroupId] = useState<string | undefined>(
    undefined
  );
  const [comment, setComment] = useState("");

  if (!book) {
    return (
      <>
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <p className="text-muted-foreground">Book not found.</p>
          <Button className="mt-4" onClick={() => router.push("/")}>
            Back to Books
          </Button>
        </main>
      </>
    );
  }

  const bookComments = comments.filter((c) => c.bookId === book.id);
  const userExistingRating = user
    ? ratings.find((r) => r.bookId === book.id && r.userId === user.id)
    : undefined;

  const userActiveBorrow = user
    ? borrowRecords.find(
        (r) =>
          r.borrowerType === "individual" &&
          r.borrowerId === user.id &&
          r.status === "active"
      )
    : undefined;

  const selectedGroup = selectedGroupId
    ? groupsStore.find((g) => g.id === selectedGroupId)
    : undefined;
  const groupIsActive = selectedGroup
    ? selectedGroup.members.length >= 3
    : false;
  const groupActiveBorrow = selectedGroup
    ? borrowRecords.find(
        (r) =>
          r.borrowerType === "group" &&
          r.borrowerId === selectedGroup.id &&
          r.status === "active"
      )
    : undefined;

  const handleRating = (rating: number) => {
    if (!user) return;
    if (userExistingRating) {
      toast({
        title: "Already Rated",
        description: "You have already rated this book.",
        variant: "destructive",
      });
      return;
    }
    ratings.push({
      id: `rating-${Date.now()}`,
      bookId: book.id,
      userId: user.id,
      rating,
      createdAt: new Date(),
    });
    const bookRatings = ratings.filter((r) => r.bookId === book.id);
    const avgRating =
      bookRatings.reduce((sum, r) => sum + r.rating, 0) / bookRatings.length;
    book.averageRating = avgRating;
    book.totalRatings = bookRatings.length;

    toast({
      title: "Rating Submitted",
      description: `You rated this book ${rating} stars.`,
    });
  };

  const handleComment = () => {
    if (!user) return;
    if (!comment.trim()) return;
    comments.push({
      id: `comment-${Date.now()}`,
      bookId: book.id,
      userId: user.id,
      userName: user.name,
      content: comment,
      createdAt: new Date(),
    });
    setComment("");
    toast({
      title: "Comment Posted",
      description: "Your comment has been added.",
    });
  };

  const handleBorrow = () => {
    if (!user) return;

    if (book.availableCopies <= 0) {
      toast({
        title: "Not Available",
        description: "This book is currently out of stock.",
        variant: "destructive",
      });
      return;
    }

    if (borrowerType === "individual") {
      if (userActiveBorrow) {
        toast({
          title: "Already Borrowed",
          description: "You can only borrow one book at a time.",
          variant: "destructive",
        });
        return;
      }
      borrowRecords.push({
        id: `borrow-${Date.now()}`,
        bookId: book.id,
        borrowerType: "individual",
        borrowerId: user.id,
        borrowDate: new Date(),
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        status: "active",
      });
    } else {
      if (!selectedGroup) {
        toast({
          title: "Select Group",
          description: "Choose a group to borrow as.",
          variant: "destructive",
        });
        return;
      }
      if (!groupIsActive) {
        toast({
          title: "Group Inactive",
          description: "Group must have at least 3 members to borrow.",
          variant: "destructive",
        });
        return;
      }
      if (groupActiveBorrow) {
        toast({
          title: "Group Already Borrowed",
          description: "This group already has an active borrow.",
          variant: "destructive",
        });
        return;
      }
      borrowRecords.push({
        id: `borrow-${Date.now()}`,
        bookId: book.id,
        borrowerType: "group",
        borrowerId: selectedGroup.id,
        borrowDate: new Date(),
        dueDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
        status: "active",
      });
    }

    book.availableCopies -= 1;
    const idx = books.findIndex((b) => b.id === book.id);
    if (idx !== -1) books[idx] = book;

    toast({
      title: "Book Borrowed",
      description:
        borrowerType === "individual"
          ? `You borrowed "${book.title}".`
          : `Group "${selectedGroup?.name}" borrowed "${book.title}".`,
    });
    router.push("/returns");
  };

  return (
    <>
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        {/* <div className="grid md:grid-cols-[360px,1fr] gap-8"> */}
        <div className="flex flex-row gap-8">
          <Card className="relative aspect-square w-1/2 overflow-hidden">
            <Image
              src={book.coverUrl || "/placeholder.svg"}
              alt={book.title}
              fill
              className="object-cover"
            />
          </Card>

          <div className="space-y-6 flex flex-col justify-center">
            <div>
              <h1 className="text-3xl font-bold text-balance">{book.title}</h1>
              <div className="mt-2 flex items-center gap-2 text-muted-foreground">
                <User className="w-4 h-4" />
                <span className="text-sm">{book.author}</span>
              </div>
            </div>

            {/* key facts only: rating, availability, price */}
            <div className="flex flex-wrap items-center gap-4 py-2">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-accent text-accent" />
                <span className="font-semibold">
                  {book.averageRating.toFixed(1)}
                </span>
                <span className="text-sm text-muted-foreground">
                  ({book.totalRatings} ratings)
                </span>
              </div>
              <div className="h-4 w-px bg-border" />
              <div className="text-sm">
                <span className="font-medium">{book.availableCopies}</span>
                <span className="text-muted-foreground">
                  {" "}
                  of {book.totalCopies} available
                </span>
              </div>
              <div className="h-4 w-px bg-border" />
              <div className="text-sm">
                <span className="text-muted-foreground">Price:</span>{" "}
                <span className="font-semibold">₹{book.price}</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <BookOpen className="w-4 h-4" />
                <span className="text-sm">Description</span>
              </div>
              <p className="text-sm leading-relaxed">{book.description}</p>
            </div>

            {/* Borrow controls moved below */}
            <div className="space-y-3">
              <Label>Borrow as</Label>
              <div className="grid sm:grid-cols-2 gap-3">
                <Select
                  value={borrowerType}
                  onValueChange={(v) =>
                    setBorrowerType(v as "individual" | "group")
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select borrower type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="individual">
                      Individual (30 days)
                    </SelectItem>
                    <SelectItem value="group">Group (180 days)</SelectItem>
                  </SelectContent>
                </Select>

                {borrowerType === "group" && (
                  <Select
                    value={selectedGroupId}
                    onValueChange={setSelectedGroupId}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choose your group" />
                    </SelectTrigger>
                    <SelectContent>
                      {userGroups.length === 0 ? (
                        <div className="px-3 py-2 text-sm text-muted-foreground">
                          No groups joined
                        </div>
                      ) : (
                        userGroups.map((g) => (
                          <SelectItem key={g.id} value={g.id}>
                            {g.name} {g.members.length < 3 ? "(Inactive)" : ""}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                )}
              </div>

              <Button
                onClick={handleBorrow}
                className="w-full"
                disabled={
                  book.availableCopies <= 0 ||
                  (borrowerType === "individual" && !!userActiveBorrow) ||
                  (borrowerType === "group" &&
                    (!selectedGroup || !groupIsActive || !!groupActiveBorrow))
                }
              >
                {book.availableCopies <= 0
                  ? "Out of Stock"
                  : borrowerType === "individual"
                  ? userActiveBorrow
                    ? "Already Borrowed a Book"
                    : "Borrow Individually"
                  : !selectedGroup
                  ? "Select a Group"
                  : !groupIsActive
                  ? "Group Inactive (need 3+ members)"
                  : groupActiveBorrow
                  ? "Group Already Borrowed"
                  : `Borrow as ${selectedGroup?.name}`}
              </Button>
            </div>
            <h3 className="font-semibold mb-3">Rate This Book</h3>
            <div className="flex items-center gap-2 mb-6">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleRating(star)}
                  disabled={!!userExistingRating}
                  className="hover:scale-110 transition-transform disabled:cursor-not-allowed"
                  aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                >
                  <Star
                    className={cn(
                      "w-8 h-8",
                      (userExistingRating ? userExistingRating.rating : 0) >=
                        star
                        ? "fill-accent text-accent"
                        : "text-muted-foreground"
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
          </div>
        </div>

        <section className="mt-10 space-y-8">
          
          {/* Community section */}
          <div className="border-t pt-6">
            

            <div className="space-y-3">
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

            <div className="space-y-4 mt-6">
              <h3 className="font-semibold">
                Comments ({bookComments.length})
              </h3>
              {bookComments.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No comments yet. Be the first to comment!
                </p>
              ) : (
                <div className="space-y-3">
                  {bookComments.map((c) => (
                    <div key={c.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">
                          {c.userName}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(c.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed">{c.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
