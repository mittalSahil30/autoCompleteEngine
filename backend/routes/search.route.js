const express = require('express');
const router = express.Router();
const { getSuggestions } = require('../controllers/search.controller');

router.get('/search', getSuggestions);

module.exports = router;