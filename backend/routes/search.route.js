const express = require('express');
const router = express.Router();
const { getSuggestions, selectQuery } = require('../controllers/search.controller');

console.log('Search route initialized');
router.get('/', getSuggestions);
router.post('/select', selectQuery);


module.exports = router;