const router = require("express").Router();
const { User, Book, UserBook, Group } = require("../models");
const { Op } = require("sequelize");

// Borrow book
router.post("/borrow", async (req, res) => {
  try {
    const { userId, groupId, bookId } = req.body;

    const book = await Book.findByPk(bookId);
    if (!book) return res.status(404).json({ error: "Book not found" });

    // Check if copies are available
    const borrowedCount = await UserBook.count({ where: { bookId } });
    if (borrowedCount >= book.copiesAvailable) return res.status(400).json({ error: "No copies available" });

    // Individual borrowing
    if (!groupId) {
      // Check if user already has a book
      const existing = await UserBook.findOne({ where: { userId } });
      if (existing) return res.status(400).json({ error: "User already borrowed a book" });

      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 30); // 30 days for individual

      const record = await UserBook.create({ userId, bookId, isIndividual: true, days: 30, createdAt: new Date() });
      return res.status(201).json({ message: "Book borrowed individually", dueDate, record });
    }

    // Group borrowing
    const group = await Group.findByPk(groupId, { include: User });
    if (!group) return res.status(404).json({ error: "Group not found" });

    if (group.Users.length < 3 || group.Users.length > 6)
      return res.status(400).json({ error: "Group size must be 3-6 members" });

    // Check if group already borrowed a book
    const existingGroup = await UserBook.findOne({ where: { userId: { [Op.in]: group.Users.map(u => u.id) }, bookId } });
    if (existingGroup) return res.status(400).json({ error: "Group already borrowed a book" });

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 180); // 180 days for group

    const records = [];
    for (const user of group.Users) {
      const record = await UserBook.create({ userId: user.id, bookId, isIndividual: false, days: 180 });
      records.push(record);
    }

    res.status(201).json({ message: "Book borrowed by group", dueDate, records });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to borrow book" });
  }
});

// Return book
router.post("/return", async (req, res) => {
  try {
    const { userId, bookId, damage } = req.body; // damage: 'none' | 'small' | 'large'
    const record = await UserBook.findOne({ where: { userId, bookId } });
    if (!record) return res.status(404).json({ error: "Borrow record not found" });

    const book = await Book.findByPk(bookId);

    // Calculate fines
    const borrowDate = new Date(record.createdAt);
    const returnDate = new Date();
    const diffDays = Math.ceil((returnDate - borrowDate) / (1000 * 60 * 60 * 24));

    let fine = 0;

    const allowedDays = record.isIndividual ? 30 : 180;

    if (diffDays > allowedDays) {
      // Full fine for missing
      fine += 2 * (book.price || 1000); // assuming price field exists
      fine += (diffDays - allowedDays) * 50; // ₹50 per extra day
    }

    if (damage === 'small') fine += 0.1 * (book.price || 1000);
    if (damage === 'large') fine += 0.5 * (book.price || 1000);

    // Delete the borrow record
    await record.destroy();

    res.status(200).json({ message: "Book returned", totalFine: fine });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to return book" });
  }
});

module.exports = router;
