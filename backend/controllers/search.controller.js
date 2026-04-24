const express = require('express');
const router = express.Router();
const axios = require('axios');
const Frequency = require('../models/GlobalFrequency');
const userSearchHistory = require('../models/userSearchHistory');


exports.getSuggestions = async (req, res) => {

   try {
      const { query, userId } = req.query;

      if(!query) {
         return res.status(400).json({error: 'Query parameter is required'});
      }

      console.log(`Received search query: ${query}`);



      const response = await axios.get(
         `http://127.0.0.1:8080/search?query=${query}&userId=${userId}`
      );
      
      console.log("c++ response", response.data);

      res.json(response.data);
   } catch (error) {
      console.error('Error fetching suggestions:', error);
      res.status(500).json({error: 'Failed to fetch suggestions'});
   }

}

exports.selectQuery = async (req, res) => {
   try {
      const { query, userId } = req.query;

      if (!query) {
         return res.status(400).json({ error: 'Query parameter is required' });
      }

      console.log(`Received search query: ${query}`);

      const [record, created] = await Frequency.findOrCreate({
         where: { query },
         defaults: {query, count:1},
      });

      if (!created) {
         record.count += 1;
         await record.save();
      }

      const [userSearchHistoryInstance, userSearchHistoryCreated] = await userSearchHistory.findOrCreate({
         where: { query, userId },
         defaults: {query, userId, personalCount: 1}
      });

      if (!userSearchHistoryCreated) {
         userSearchHistoryInstance.personalCount += 1;
         await userSearchHistoryInstance.save();
      }

      res.status(200).json({success: true});

   } catch (err) {
      console.error("error saving selected query:", error);
      res.status(500).json({ error: 'Failed to save the query'});
   }
}