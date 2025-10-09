// "use client"

// import { borrowRecords, groups,Book } from "@/lib/store"
// import { Navbar } from "@/components/navbar"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { useToast } from "@/hooks/use-toast"
// import { BookOpen, Calendar, AlertCircle } from "lucide-react"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { useAuth } from "@/components/auth-provider"
// import { useEffect, useState } from "react"
// import { BookCard } from "@/components/book-card"


// export default function ReturnsPage() {
//   const { user } = useAuth()
//   const { toast } = useToast()
//   const [userBorrows, setuserBorrows] = useState(0);

// const [books, setBooks] = useState<Book[]>([]); // empty array by default

// useEffect(() => {
//   const fetchBooks = async () => {
//     try {
//       const userId = localStorage.getItem("userId");
//       const response = await fetch(`http://localhost:5000/api/getUserAssignedBooks/${userId}`, {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           "Authorization": `Bearer ${localStorage.getItem("authToken")}`,
//         },
//       });

//       if (response.ok) {
//         const data = await response.json();
//         setBooks(data); // or setBooks(data.books) if API returns { books: [...] }
//       } else {
//         const err = await response.json();
//         alert(err.error || "Failed to fetch books");
//       }
//     } catch (error) {
//       alert("Something went wrong in getting books, please try again.");
//       console.error(error);
//     }
//   };

//   fetchBooks();
// }, []);

//   const userGroupIds = user ? groups.filter((g) => g.members.includes(user.id)).map((g) => g.id) : []

//   // const userBorrows = user
//   //   ? borrowRecords.filter(
//   //       (r) =>
//   //         r.status === "active" &&
//   //         ((r.borrowerType === "individual" && r.borrowerId === user.id) ||
//   //           (r.borrowerType === "group" && userGroupIds.includes(r.borrowerId))),
//   //     )
//   //   : []

//   const calculateFine = (borrow: (typeof borrowRecords)[0]) => {
//     const now = new Date()
//     const dueDate = new Date(borrow.dueDate)
//     const book = books.find((b) => b.id === borrow.bookId)
//     if (!book) return 0
//     if (now > dueDate) {
//       const daysLate = Math.ceil((now.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24))
//       const missingFine = book.price * 2
//       const lateFine = daysLate * 50
//       return missingFine + lateFine
//     }
//     return 0
//   }

//   const handleReturn = (borrowId: string, condition: "good" | "small-damage" | "large-damage") => {
//     const borrow = borrowRecords.find((r) => r.id === borrowId)
//     if (!borrow) return
//     const book = books.find((b) => b.id === borrow.bookId)
//     if (!book) return

//     let fine = calculateFine(borrow)
//     if (condition === "small-damage") fine += book.price * 0.1
//     else if (condition === "large-damage") fine += book.price * 0.5

//     borrow.status = "returned"
//     borrow.returnDate = new Date()

//     book.availableCopies += 1
//     const bookIndex = books.findIndex((b) => b.id === book.id)
//     if (bookIndex !== -1) books[bookIndex] = book

//     toast({
//       title: "Book Returned",
//       description:
//         fine > 0 ? `Book returned. Total fine: ₹${fine.toFixed(2)}` : "Book returned successfully with no fine.",
//       variant: fine > 0 ? "destructive" : "default",
//     })
//   }

//   const getDaysRemaining = (dueDate: Date) => {
//     const now = new Date()
//     const due = new Date(dueDate)
//     const diff = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
//     return diff
//   }

//   return (
//     <>
//       <Navbar />
//       <main className="container mx-auto px-4 py-8">
//         <div className="mb-8">
//           <h1 className="text-4xl font-bold mb-2 text-balance">Return Books</h1>
//           <p className="text-muted-foreground leading-relaxed">
//             Manage your borrowed books and return them on time to avoid fines.
//           </p>
//         </div>

//         <Alert className="mb-6">
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>Fine Rules</AlertTitle>
//           <AlertDescription className="text-sm space-y-1 mt-2">
//             <div>
//               • Missing/Not returned after deadline: <strong>200% of book price</strong>
//             </div>
//             <div>
//               • Late return: <strong>₹50 per extra day</strong>
//             </div>
//             <div>
//               • Small damage: <strong>10% of book price</strong>
//             </div>
//             <div>
//               • Large damage: <strong>50% of book price</strong>
//             </div>
//           </AlertDescription>
//         </Alert>

//         {books.length === 0  ? (
//           <Card>
//             <CardContent className="flex flex-col items-center justify-center py-12">
//               <BookOpen className="w-16 h-16 text-muted-foreground mb-4" />
//               <h3 className="text-lg font-semibold mb-2">No Active Borrows</h3>
//               <p className="text-sm text-muted-foreground text-center">You don't have any books to return</p>
//             </CardContent>
//           </Card>
//         ) : (
//           <div className="space-y-4">
// <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//     {books.map((book) => (
//       <BookCard key={book.id} book={book} />
//     ))}
//   </div>
//         )}
//       </main>
//     </>
//   )
// }
// "use client"

// import { borrowRecords, groups, Book } from "@/lib/store"
// import { Navbar } from "@/components/navbar"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { useToast } from "@/hooks/use-toast"
// import { BookOpen, Calendar, AlertCircle } from "lucide-react"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { useAuth } from "@/components/auth-provider"
// import { useEffect, useState } from "react"
// import { BookCard } from "@/components/book-card"

// export default function ReturnsPage() {
//   const { user } = useAuth()
//   const { toast } = useToast()
// const [groupName, setGroupName] = useState("");
//   const [groupTitle, setGroupTitle] = useState("");

//   const [groupImage, setGroupImage] = useState("");
//   const [dialogOpen, setDialogOpen] = useState(false);

//   const [groups, setGroups] = useState<Group[]>([]);
//   const [membersModal, setMembersModal] = useState<Group | null>(null);
//   const [books, setBooks] = useState<Book[]>([]) // all assigned books

//   // Fetch user-assigned books
//   useEffect(() => {
//     const fetchBooks = async () => {
//       try {
//         const userId = localStorage.getItem("userId")
//         const response = await fetch(
//           `http://localhost:5000/api/getUserAssignedBooks/${userId}`,
//           {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${localStorage.getItem("authToken")}`,
//             },
//           }
//         )

//         if (response.ok) {
//           const data = await response.json()
//           setBooks(data) // assuming API returns array of Book
//         } else {
//           const err = await response.json()
//           alert(err.error || "Failed to fetch books")
//         }
//       } catch (error) {
//         alert("Something went wrong in getting books, please try again.")
//         console.error(error)
//       }
//     }

//     fetchBooks()
//   }, [])

//   const userGroupIds = user
//     ? groups.filter((g) => g.members.includes(user.id)).map((g) => g.id)
//     : []

//   const calculateFine = (borrow: typeof borrowRecords[0]) => {
//     const now = new Date()
//     const dueDate = new Date(borrow.dueDate)
//     const book = books.find((b) => b.id === borrow.bookId)
//     if (!book) return 0
//     if (now > dueDate) {
//       const daysLate = Math.ceil((now.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24))
//       const missingFine = book.price * 2
//       const lateFine = daysLate * 50
//       return missingFine + lateFine
//     }
//     return 0
//   }

//   const handleReturn = (
//     borrowId: string,
//     condition: "good" | "small-damage" | "large-damage"
//   ) => {
//     const borrow = borrowRecords.find((r) => r.id === borrowId)
//     if (!borrow) return
//     const book = books.find((b) => b.id === borrow.bookId)
//     if (!book) return

//     let fine = calculateFine(borrow)
//     if (condition === "small-damage") fine += book.price * 0.1
//     else if (condition === "large-damage") fine += book.price * 0.5

//     borrow.status = "returned"
//     borrow.returnDate = new Date()

//     book.availableCopies += 1
//     setBooks((prevBooks) =>
//       prevBooks.map((b) => (b.id === book.id ? { ...book } : b))
//     )

//     toast({
//       title: "Book Returned",
//       description:
//         fine > 0
//           ? `Book returned. Total fine: ₹${fine.toFixed(2)}`
//           : "Book returned successfully with no fine.",
//       variant: fine > 0 ? "destructive" : "default",
//     })
//   }

//   const getDaysRemaining = (dueDate: Date) => {
//     const now = new Date()
//     const due = new Date(dueDate)
//     return Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
//   }

//   return (
//     <>
//       <Navbar />
//       <main className="container mx-auto px-4 py-8">
//         <div className="mb-8">
//           <h1 className="text-4xl font-bold mb-2 text-balance">Return Books</h1>
//           <p className="text-muted-foreground leading-relaxed">
//             Manage your borrowed books and return them on time to avoid fines.
//           </p>
//         </div>

//         <Alert className="mb-6">
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>Fine Rules</AlertTitle>
//           <AlertDescription className="text-sm space-y-1 mt-2">
//             <div>
//               • Missing/Not returned after deadline: <strong>200% of book price</strong>
//             </div>
//             <div>• Late return: <strong>₹50 per extra day</strong></div>
//             <div>• Small damage: <strong>10% of book price</strong></div>
//             <div>• Large damage: <strong>50% of book price</strong></div>
//           </AlertDescription>
//         </Alert>
// <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
//             <DialogTrigger asChild>
//               <Button className="gap-2">
//                 <Plus className="w-4 h-4" />
//                 Create Group
//               </Button>
//             </DialogTrigger>
//             <DialogContent>
//               <DialogHeader>
//                 <DialogTitle>Create New Group</DialogTitle>
//               </DialogHeader>
//               <div className="space-y-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="groupName">Group Name</Label>
//                   <Input
//                     id="groupName"
//                     placeholder="Enter group name"
//                     value={groupName}
//                     onChange={(e) => setGroupName(e.target.value)}
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="groupName">Group Title</Label>
//                   <Input
//                     id="groupName"
//                     placeholder="Enter group name"
//                     value={groupTitle}
//                     onChange={(e) => setGroupTitle(e.target.value)}
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="groupName">Group </Label>
//                   <Input
//                     id="groupName"
//                     placeholder="Enter group name"
//                     value={groupName}
//                     onChange={(e) => setGroupName(e.target.value)}
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="groupImage">Group Image URL (Optional)</Label>
//                   <Input
//                     id="groupImage"
//                     placeholder="Enter image URL"
//                     value={groupImage}
//                     onChange={(e) => setGroupImage(e.target.value)}
//                   />
//                 </div>
//                 <Button onClick={handleCreateGroup} className="w-full">
//                   Create Group
//                 </Button>
//               </div>
//             </DialogContent>
//           </Dialog>
//         </div>
//         {books.length === 0 ? (
//           <Card>
//             <CardContent className="flex flex-col items-center justify-center py-12">
//               <BookOpen className="w-16 h-16 text-muted-foreground mb-4" />
//               <h3 className="text-lg font-semibold mb-2">No Active Borrows</h3>
//               <p className="text-sm text-muted-foreground text-center">
//                 You don't have any books to return
//               </p>
//             </CardContent>
//           </Card>
//         ) : (
//           <div className="space-y-4">
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//               {/* {books.map((book) => ( */}
//                 <BookCard key={books.id} book={books} />
//               {/* ))} */}
//             </div>
//           </div>
//         )}
//       </main>
//     </>
//   )
// }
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
  const [userBorrows, setUserBorrows] = useState(0)

  const [dialogOpen, setDialogOpen] = useState(false)
  const [modalMessage, setModalMessage] = useState("")

  const showModal = (message: string) => {
    setModalMessage(message)
    setDialogOpen(true)
  }

  // Fetch user assigned books
  useEffect(() => {
    const fetchBooks = async () => {
      try {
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
        if (response.ok) {
          const data = await response.json()
          setBooks(data)
          setUserBorrows(data.length)
        } else {
          const err = await response.json()
          showModal(err.error || "Failed to fetch books")
        }
      } catch (error) {
        showModal("Something went wrong while fetching books.")
        console.error(error)
      }
    }
    fetchBooks()
  }, [])

  const userGroupIds = user
    ? groups.filter((g) => g.members.includes(user.id)).map((g) => g.id)
    : []

  const calculateFine = (borrow: typeof borrowRecords[0]) => {
    const now = new Date()
    const dueDate = new Date(borrow.dueDate)
    const book = books.find((b) => b.id === borrow.bookId)
    if (!book) return 0
    if (now > dueDate) {
      const daysLate = Math.ceil(
        (now.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24)
      )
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

    showModal(
      fine > 0
        ? `Book returned. Total fine: ₹${fine.toFixed(2)}`
        : "Book returned successfully with no fine."
    )
  }

  const getDaysRemaining = (dueDate: Date) => {
    const now = new Date()
    const due = new Date(dueDate)
    return Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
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
        </Alert>
         <Button onClick={() => setDialogOpen(true)} className="mb-4">
      Return Book
    </Button>
        {books.length === 0 ? (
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
            {/* {books.map((book) => ( */}
              <BookCard key={books.id} book={books} />
            {/* ))} */}
          </div>
        )}


        {/* Modal */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Notification</DialogTitle>
            </DialogHeader>
            <DialogDescription>{modalMessage}</DialogDescription>
            <div className="mt-4 flex justify-end">
              <Button onClick={() => setDialogOpen(false)}>Close</Button>
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </>
  )
}
