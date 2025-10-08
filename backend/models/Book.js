module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Book', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    author: { type: DataTypes.STRING, allowNull: false },
    copiesAvailable: { type: DataTypes.INTEGER, allowNull: false },
    rating: { type: DataTypes.FLOAT },
    info: { type: DataTypes.STRING },
    genre: { type: DataTypes.STRING },
    language: { type: DataTypes.STRING },
    image: { type: DataTypes.STRING }, // store public URL from Supabase
  }, { timestamps: true });
};
