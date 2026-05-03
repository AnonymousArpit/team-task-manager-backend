const express = require('express');
const { createProject, getProjects } = require('../controllers/projectController');
const auth = require('../middleware/auth');
const { requireAdmin } = require('../middleware/authRole');
const router = express.Router();

router.use(auth);
router.post('/', requireAdmin, createProject);
router.get('/', getProjects);

module.exports = router;