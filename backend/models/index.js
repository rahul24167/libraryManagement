const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

// Initialize Sequelize
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false, // set true if you want SQL logs
});

// Import models
const User = require('./User')(sequelize, DataTypes);
const Book = require('./Book')(sequelize, DataTypes);
const Group = require('./Group')(sequelize, DataTypes);
const UserBook = require('./UserBook')(sequelize, DataTypes);

// Define associations

// User ↔ Group
User.belongsTo(Group, { foreignKey: 'groupId' });
Group.hasMany(User, { foreignKey: 'groupId' });

// UserBook ↔ User & Book
UserBook.belongsTo(User, { foreignKey: 'userId' });
UserBook.belongsTo(Book, { foreignKey: 'bookId' });

User.hasMany(UserBook, { foreignKey: 'userId' });
Book.hasMany(UserBook, { foreignKey: 'bookId' });


Group.hasMany(User, { foreignKey: "groupId" });
User.belongsTo(Group, { foreignKey: "groupId" });

// Export everything
const db = {
  sequelize,
  Sequelize,
  User,
  Book,
  Group,
  UserBook,
  sync: async () => {
    try {
      await sequelize.authenticate();
      console.log('Database connected successfully.');
      await sequelize.sync({ alter: true }); // creates missing tables & columns
      console.log('All models synced successfully.');
    } catch (error) {
      console.error('Failed to sync database:', error);
    }
  },
};

module.exports = db;
