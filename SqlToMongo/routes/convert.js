const express = require('express');
const router = express.Router();
const convertController = require('../controllers/convertController');
router.get('/tables', convertController.getAlltables);
router.get('/schema', convertController.createSchema);
router.get('/downloadSchema', convertController.downloadSchema);
router.get('/descTable', convertController.descTable);
router.get('/table/:table/limit/:limit', convertController.tableLimit);

// Add other routes as needed

module.exports = router;