const sequilize = require('../config/db');
const { DataTypes } = require('sequelize');

const Frequency = sequilize.define('Frequency', {
   word: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
   },
   count: {
      type: DataTypes.INTEGER,

   }
}, {
   timestamps: false,
   tableName: 'frequency'
});

module.exports = Frequency;