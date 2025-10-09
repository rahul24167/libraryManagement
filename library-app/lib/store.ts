// In-memory data store for the library app

export interface Book {
  id: string
  title: string
  author: string
  copiesAvailable: number
  rating: number
  info?: string
  genre: string
  language: string
  image: string
  createdAt: string
  updatedAt: string
  
}
export interface BorrowRecord {
  id: string
  bookId: string
  borrowerType: "individual" | "group"
  borrowerId: string
  borrowDate: Date
  dueDate: Date
  returnDate?: Date
  status: "active" | "returned" | "overdue"
}

export interface Group {
  id: string
  title: string
  photo: string
  name: string
  adminName: string
  Users?: number[]
  createdAt: String
  updatedAt: String
}

export interface Rating {
  id: string
  bookId: string
  userId: string
  rating: number
  createdAt: Date
}

export interface Comment {
  id: string
  bookId: string
  userId: string
  userName: string
  content: string
  createdAt: Date
}

// User type for reference
export interface User {
  id: string
  name: string
  email: string
}

// Sample data
// export const books: Book[] = [
//   {
//     id: "1",
//     title: "The Great Gatsby",
//     author: "F. Scott Fitzgerald",
//     description:
//       "A classic American novel set in the Jazz Age, exploring themes of wealth, love, and the American Dream.",
//     coverUrl: "/great-gatsby-book-cover.png",
//     category: "Fiction",
//     price: 500,
//     availableCopies: 3,
//     totalCopies: 3,
//     averageRating: 4.5,
//     totalRatings: 120,
//   },
//   {
//     id: "2",
//     title: "To Kill a Mockingbird",
//     author: "Harper Lee",
//     description: "A powerful story of racial injustice and childhood innocence in the American South.",
//     coverUrl: "/to-kill-a-mockingbird-cover.png",
//     category: "Fiction",
//     price: 450,
//     availableCopies: 2,
//     totalCopies: 3,
//     averageRating: 4.8,
//     totalRatings: 200,
//   },
//   {
//     id: "3",
//     title: "1984",
//     author: "George Orwell",
//     description: "A dystopian social science fiction novel exploring surveillance, propaganda, and totalitarianism.",
//     coverUrl: "/1984-book-cover.png",
//     category: "Science Fiction",
//     price: 400,
//     availableCopies: 3,
//     totalCopies: 3,
//     averageRating: 4.6,
//     totalRatings: 150,
//   },
//   {
//     id: "4",
//     title: "Pride and Prejudice",
//     author: "Jane Austen",
//     description: "A romantic novel of manners set in Georgian England, following Elizabeth Bennet and Mr. Darcy.",
//     coverUrl: "/pride-and-prejudice-cover.png",
//     category: "Romance",
//     price: 350,
//     availableCopies: 3,
//     totalCopies: 3,
//     averageRating: 4.7,
//     totalRatings: 180,
//   },
//   {
//     id: "5",
//     title: "The Catcher in the Rye",
//     author: "J.D. Salinger",
//     description: "A controversial coming-of-age novel following teenager Holden Caulfield in New York City.",
//     coverUrl: "/catcher-in-the-rye-cover.png",
//     category: "Fiction",
//     price: 420,
//     availableCopies: 1,
//     totalCopies: 3,
//     averageRating: 4.2,
//     totalRatings: 90,
//   },
//   {
//     id: "6",
//     title: "The Hobbit",
//     author: "J.R.R. Tolkien",
//     description: "A fantasy adventure following Bilbo Baggins on a quest to reclaim treasure from a dragon.",
//     coverUrl: "/the-hobbit-book-cover.png",
//     category: "Fantasy",
//     price: 550,
//     availableCopies: 3,
//     totalCopies: 3,
//     averageRating: 4.9,
//     totalRatings: 250,
//   },
//   {
//     id: "7",
//     title: "Brave New World",
//     author: "Aldous Huxley",
//     description: "A dystopian novel set in a futuristic World State, exploring technology and social control.",
//     coverUrl: "/brave-new-world-cover.png",
//     category: "Science Fiction",
//     price: 380,
//     availableCopies: 2,
//     totalCopies: 3,
//     averageRating: 4.4,
//     totalRatings: 110,
//   },
//   {
//     id: "8",
//     title: "The Lord of the Rings",
//     author: "J.R.R. Tolkien",
//     description: "An epic high-fantasy novel following the quest to destroy the One Ring and defeat the Dark Lord.",
//     coverUrl: "/the-lord-of-the-rings-book-cover.jpg",
//     category: "Fantasy",
//     price: 800,
//     availableCopies: 3,
//     totalCopies: 3,
//     averageRating: 5.0,
//     totalRatings: 300,
//   },
// ]

export const borrowRecords: BorrowRecord[] = []
export const groups: Group[] = []
export const ratings: Rating[] = []
export const comments: Comment[] = []

// Mock current user for legacy code paths (not used after auth)
export const currentUser = {
  id: "user-1",
  name: "John Doe",
  email: "john@example.com",
}
