module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Group', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false },
  photo: { type: DataTypes.STRING },
  name: { type: DataTypes.STRING, allowNull: false },
  adminName: { type: DataTypes.STRING, allowNull: false },
  }, {
    timestamps: true,
  });
};
