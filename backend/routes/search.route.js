const express = require('express');
const router = express.Router();
const { getSuggestions } = require('../controllers/search.controller');

console.log('Search route initialized');
router.get('/', getSuggestions);


module.exports = router;