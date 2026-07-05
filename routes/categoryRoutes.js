const express = require('express');
const router = express.Router();
const { getAll, create } = require('../controllers/categoryController');
router.get('/', getAll);
router.post('/', create);
module.exports = router;