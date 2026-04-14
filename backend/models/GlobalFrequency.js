const sequilize = require('../config/db');
const { DataTypes } = require('sequelize');

const GlobalFrequency = sequilize.define('GlobalFrequency', {
   id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
   },
   query: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
   },
   count: {
      type: DataTypes.INTEGER,
      defaultValue: 1
   },
   isTrending: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
   }
}, {
   timestamps: {
      updatedAt: true,
      createdAt: true
   },
   tableName: 'global_frequency'
});

module.exports = GlobalFrequency;