const router = require("express").Router();
const { User,Book,UserBook } = require("../models");
const supabase = require("../supabaseClient");
const multer = require("multer");
const verifyToken = require("../middleware/authMiddleware");


// Use memory storage for multer
const upload = multer({ storage: multer.memoryStorage() });

// Create book with image
router.post("/createBook", verifyToken, upload.single("image"), async (req, res) => {
  try {
    const { title, author, copiesAvailable, rating, info, genre, language } = req.body;
    let imageUrl = null;

    if (req.file) {
      const fileName = `${Date.now()}_${req.file.originalname}`;

      // Upload file to Supabase Storage
      const { data, error } = await supabase.storage
        .from("dummybucket")
        .upload(fileName, req.file.buffer, {
          contentType: req.file.mimetype,
          upsert: false,
        });

      if (error) throw error;

      // Get the public URL correctly
      const { data: publicData } = supabase.storage
        .from("dummybucket")
        .getPublicUrl(fileName);

      imageUrl = publicData.publicUrl; 
      console.log("Public URL:", imageUrl);
    }

    const book = await Book.create({
      title,
      author,
      copiesAvailable,
      rating,
      info,
      genre,
      language,
      image: imageUrl,
    });

    res.status(201).json({ message: "Book created", book });
  } catch (err) {
    console.error("Error creating book:", err);
    res.status(500).json({ error: "Failed to create book" });
  }
});



// Get all books
router.get("/getBooks", verifyToken,async (req, res) => {
  try {
    const books = await Book.findAll();
    res.status(200).json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch books" });
  }
});

router.get("/getUserAssignedBooks/:id", verifyToken,async (req, res) => {
  try {
      const userBookRecord = await UserBook.findOne({
    where: {userId:req.params.id},
  });

  // if (!userBookRecord) {
  //   return res.status(404).json({ message: "No borrowed books found for this user." });
  // }

  // Step 2: Find the active (not returned) record for this user and book
  const activeUserBook = await UserBook.findOne({
    where: {
      userId:req.params.id,
      bookId: userBookRecord.bookId,
      returned: false, // or isReturned: false, based on your column name
    },
  });

  let bookDetails = null;

  // Step 3: If such record exists, fetch corresponding book details
  if (activeUserBook) {
    bookDetails = await Book.findOne({
      where: { id: activeUserBook.bookId },
    });
  }

  // Step 4: Return the book details or null if not found
  return res.status(200).json(bookDetails);
  //   const books = await UserBook.findOne({userId:req.params.id});
  //     const userBook = await UserBook.findOne({
  //     where: {
  //       userId: req.params.id,
  //       bookId: books.bookId,
  //       return: false, 
  //     },
  //   });
  //   let bookDetails=null;
  //   if(userBook){
  //  bookDetails=await Book.findOne({id:books.bookId});
  //   }

    // res.status(200).json(bookDetails)
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch books" });
  }
});

router.get("/getBook/:id", verifyToken,async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findOne({ where: { id } });
    res.status(200).json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch books" });
  }
});

router.get("/getBook/:id", verifyToken,async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findOne({ where: { id } });
    res.status(200).json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch books" });
  }
});
router.post("/assignUserBook", verifyToken,async (req, res) => {
  try {
    const {userId, bookId}=req.body;
    const record = await UserBook.findOne({ where: { userId,returned:false} });
    if (record) return res.status(404).json({ error: "Book has been already borrowed by User" });

    const userDetails = await User.findOne({ where: { id: userId } });
    const isIndividual = userDetails.groupId == null;
    const books = await UserBook.create({
    userId,
    bookId,
    isIndividual,
    returned:FALSE
    });
    const book =await Book.findOne({ where: { id: bookId } });
    book.copiesAvailable=book.copiesAvailable-1;
    await book.save();
    res.status(200).json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch books" });
  }
});


router.get("/getUserBook/:userId", verifyToken, async (req, res) => {
  try {
    const { userId } = req.params;

    const userBooks = await UserBook.findAll({
      where: { userId, returned: false },
      include: [{ model: Book, attributes: ["title"] }],
    });
    console.log(userBooks);

    const today = new Date();
    const penaltyRate = 10; // ₹10/day

    // Calculate penalty dynamically
    const updatedRecords = userBooks.map((ub) => {
      let penalty = 0;
      if (today > ub.dueDate) {
        const daysLate = Math.ceil(
          (today - ub.dueDate) / (1000 * 60 * 60 * 24)
        );
        penalty = daysLate * penaltyRate;
      }
      return {
        id: ub.id,
        bookTitle: ub.Book.title,
        dueDate: ub.dueDate,
        returned: ub.returned,
        penalty,
        createdAt:ub.createdAt
      };
    });

    res.status(200).json(updatedRecords);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch user books" });
  }
});


router.post("/returnBook", verifyToken, async (req, res) => {
  try {
    const { userId,bookId } = req.body;

    const userBook = await UserBook.findOne({userId,bookId});
    if (!userBook) return res.status(404).json({ error: "Record not found" });
    if (!userBook) return res.status(404).json({ error: "Record not found" });
    console.log(userBook);
    console.log(userBook.returned)
    // if (userBook.returned) {
    //   return res.status(400).json({ error: "Book already returned" });
    // }

   const user = await User.findByPk(userBook.userId);
    const book = await Book.findByPk(userBook.bookId);

    const today = new Date();
    const createdAt = new Date(userBook.created_at); // when borrowed
    const penaltyRate = 10; // ₹10/day

    // Determine free duration based on user type
    const allowedMonths = user.groupId ? 6 : 1;
    const allowedDurationMs = allowedMonths * 30 * 24 * 60 * 60 * 1000; // approx

    const allowedDate = new Date(createdAt.getTime() + allowedDurationMs);

    let penalty = 0;
    if (today > allowedDate) {
      const daysLate = Math.ceil((today - allowedDate) / (1000 * 60 * 60 * 24));
      penalty = daysLate * penaltyRate;
    }

    // Mark as returned and add penalty
    await userBook.update({ returned: true, penalty });
    await userBook.destroy();

    // Increase available copies
    await book.update({ copiesAvailable: book.copiesAvailable + 1 });
    book.save();   
    
    res.status(200).json({
      message: "Book returned successfully",
      returned: true,
      penalty,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to return book" });
  }
});


router.post("/addCommentOrReview", verifyToken, async (req, res) => {
  try {
    const { userId, bookId, comment, rating } = req.body;

    // 1️⃣ Fetch the book
    const book = await Book.findOne({ where: { id: bookId } });
    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    // 2️⃣ Handle comments (array)
    let existingComments = book.comments || []; // Ensure not null
    if (comment) {
      const newComment = {
        userId,
        comment,
        date: new Date().toISOString(),
      };
      existingComments.push(newComment);
      book.comments = existingComments;
    }

    // 3️⃣ Handle ratings — update average
    if (rating !== undefined && rating !== null) {
      if (!book.ratingCount) book.ratingCount = 0;
      if (!book.rating) book.rating = 0;

      // If book already has rating, calculate average
      const newRating =
        (book.rating * book.ratingCount + rating) / (book.ratingCount + 1);
      book.rating = newRating;
      book.ratingCount += 1;
    }

    // 4️⃣ Save updates
    await book.save();

    res.status(200).json({
      message: "Comment/Review added successfully",
      book,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add comment or review" });
  }
});


module.exports = router;
