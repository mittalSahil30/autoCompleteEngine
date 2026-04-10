const { DataTypes } = require('sequelize');
const Users = require('./Users');

const sequelize = require('../config/db');

const UserHistory = sequelize.define('UserHistory', {
   user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true
     
   },
   query: DataTypes.STRING,
}, {
   timestamps: true,
   tableName: 'user_search_history'
});

module.exports = UserHistory;
