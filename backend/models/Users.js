const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');


const Users = sequelize.define('Users', {
   id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
   },
   username: {
      type: DataTypes.STRING,
      allowNull: false,
   },
   email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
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
