

module.exports = (sequelize, DataTypes) => {
  return sequelize.define('UserBook', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  penalty: { type: DataTypes.FLOAT, defaultValue: 0 },
  days: { type: DataTypes.INTEGER },
  isIndividual: { type: DataTypes.BOOLEAN, defaultValue: true },
  returned: { type: DataTypes.BOOLEAN, defaultValue: false },
  }, {
    timestamps: true,
  });
};

