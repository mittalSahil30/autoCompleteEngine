const sequelize = require('./config/db');
const User = require('./models/Users');
const GlobalQuery = require('./models/GlobalFrequency');
const SearchLogs = require('./models/SearchLogs');
const userSearchHistory = require('./models/userSearchHistory');


const createTables = async () => {
   try {
      await sequelize.sync({ force: true });
      console.log("Success: Tables created in MySQL Workbench!");
      process.exit();
   } catch (error) {
      console.error("Error creating tables:", error);
   }
};

createTables();