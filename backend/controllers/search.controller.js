const express = require('express');
const router = express.Router();
const axios = require('axios');

exports.getSuggestions = async (req, res) => {

   try {
      const { query } = req.query;

      if(!query) {
         return res.status(400).json({error: 'Query parameter is required'});
      }
      console.log(`Received search query: ${query}`);

      const response = await axios.get(
         `http://127.0.0.1:8080/search?query=${query}`
      );

      console.log("c++response", response.data);

      res.json(response.data);
   } catch (error) {
      console.error('Error fetching suggestions:', error);
      res.status(500).json({error: 'Failed to fetch suggestions'});
   }

}