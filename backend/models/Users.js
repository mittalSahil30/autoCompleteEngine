const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');


const Users = sequelize.define('Users', {
   user_id: {
      autoINCREMENT: true,
      type: DataTypes.INTEGER,
      primaryKey: true,
   },
   username: {
      type: DataTypes.STRING,
      allowNull: false,
   },
   email: {
      type: DataTypes.STRING,
      unique: true,
   },
   password: {
      type: DataTypes.STRING,
      allowNull: false,
   }
}, {
   timeStamps: true,
   tableName: 'users'
});

module.exports = Users;
