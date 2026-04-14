const sequilize = require('../config/db');
const { DataTypes } = require('sequelize');
const { Users } = require('./Users');

const SearchLogs = sequilize.define('SearchLogs', {
   id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true
   },
   userId: {
      type: DataTypes.INTEGER,
       references: {
         model: 'Users',
         key: 'id'
      }
   },
   query: {
      type: DataTypes.STRING,
      allowNull: false,
   },

}, {
   timestamps: {
      createdAt: true,
      updatedAt: true
   }
});

module.exports = SearchLogs;