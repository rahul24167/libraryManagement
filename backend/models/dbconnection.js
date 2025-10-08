const { Sequelize } = require('sequelize');

const sequelize = new Sequelize("postgresql://postgres.cmpwljylnhsxakjymige:omkar1234@aws-1-ap-southeast-1.pooler.supabase.com:6543/postgres", {
  dialect: 'postgres',
  logging: false, // set true if you want SQL logs
});

module.exports = sequelize;
